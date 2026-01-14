import Plant from "../models/Plant.js";
import { uploadToCloudinary, deleteFromCloudinary } from '../utils/cloudinaryUtil.js';

export const addMyPlant = async (req, res) => {
    try {
        const { name, description, privatized } = req.body;
        const userId = req.user._id;
        let imageUrl = null;
        let imageId = null;

        if (!name) {
            return res.status(400).json({ message: 'Tên cây là bắt buộc' });
        }

        if (req.file) {
            try {
                const uploadResult = await uploadToCloudinary(
                    req.file.buffer,
                    userId.toString(),
                    'plants'
                );
                imageUrl = uploadResult.imageUrl;
                imageId = uploadResult.imageId;
            } catch (uploadError) {
                console.error('Lỗi upload ảnh:', uploadError);
                return res.status(500).json({ message: 'Lỗi upload ảnh' });
            }
        }

        const newMyPlant = await Plant.create({
            name,
            description,
            imageUrl,
            imageId,
            privatized: privatized === 'true' || privatized === true,
            userId
        });

        return res.status(201).json(newMyPlant);
    } catch (error) {
        console.error('Lỗi thêm cây của tôi:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const getMyPlants = async (req, res) => {
    try {
        const userId = req.user._id;
        const myPlants = await Plant.find({ userId }).sort({ createdAt: -1 });
        return res.status(200).json(myPlants);
    } catch (error) {
        console.error('Lỗi lấy danh sách cây của tôi:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const updateMyPlant = async (req, res) => {
    try {
        const myPlantId = req.params.id;
        const userId = req.user._id;

        const name = req.body?.name;
        const description = req.body?.description;
        const privatized = req.body?.privatized;

        const myPlant = await Plant.findOne({ _id: myPlantId, userId });
        if (!myPlant) {
            return res.status(404).json({ message: 'Cây không tìm thấy' });
        }

        const imageFile = req.file || (req.files && req.files.find(f => f.fieldname === 'image'));
        
        if (imageFile) {
            try {
                if (myPlant.imageId) {
                    await deleteFromCloudinary(myPlant.imageId);
                }

                const uploadResult = await uploadToCloudinary(
                    imageFile.buffer,
                    userId.toString(),
                );
                myPlant.imageUrl = uploadResult.imageUrl;
                myPlant.imageId = uploadResult.imageId;
            } catch (uploadError) {
                console.error('Lỗi upload ảnh:', uploadError);
                return res.status(500).json({ message: 'Lỗi upload ảnh' });
            }
        }

        if (name !== undefined && name !== '') {
            myPlant.name = name;
        }
        if (description !== undefined) {
            myPlant.description = description;
        }
        if (privatized !== undefined) {
            myPlant.privatized = privatized === 'true' || privatized === true;
        }

        await myPlant.save();
        return res.status(200).json(myPlant);

    } catch (error) {
        console.error('Lỗi cập nhật cây của tôi:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }   
};

export const getMyPlantById = async (req, res) => {
    try {
        const userId = req.user._id;
        const plantId = req.params.id;

        const myPlant = await Plant.findOne({
            _id: plantId,
            userId: userId
        });

        if (!myPlant) {
            return res.status(404).json({ message: 'Cây không tìm thấy' });
        }

        return res.status(200).json(myPlant);
    } catch (error) {
        console.error('Lỗi lấy thông tin cây:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const deleteMyPlant = async (req, res) => {
    try {
        const myPlantId = req.params.id;
        const userId = req.user._id;

        const myPlant = await Plant.findOne({ _id: myPlantId, userId });
        if (!myPlant) {
            return res.status(404).json({ message: 'Cây của tôi không tìm thấy' });
        }

        if (myPlant.imageId) {
            await deleteFromCloudinary(myPlant.imageId);
        }

        if (myPlant.growDiary && myPlant.growDiary.length > 0) {
            const deletePromises = myPlant.growDiary
                .filter(entry => entry.photoId)
                .map(entry => deleteFromCloudinary(entry.photoId));
            await Promise.all(deletePromises);
        }

        await myPlant.deleteOne();
        return res.sendStatus(204);
        
    } catch (error) {
        console.error('Lỗi xóa cây của tôi:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const addGrowDiaryEntry = async (req, res) => {
    try {
        const myPlantId = req.params.id;
        const userId = req.user._id;
        const { date, note, privatized } = req.body;
        let photoUrl = null;
        let photoId = null;

        const myPlant = await Plant.findOne({ _id: myPlantId, userId });
        if (!myPlant) {
            return res.status(404).json({ message: 'Cây của tôi không tìm thấy' });
        }

        if (req.file) {
            try {
                const uploadResult = await uploadToCloudinary(
                    req.file.buffer,
                    userId.toString(),
                    'diary'  
                );
                photoUrl = uploadResult.imageUrl;
                photoId = uploadResult.imageId;
            } catch (uploadError) {
                console.error('Lỗi upload ảnh:', uploadError);
                return res.status(500).json({ message: 'Lỗi upload ảnh' });
            }
        }

        const newEntry = {
            date: date || new Date(),
            note,
            photoUrl,
            photoId,
            privatized: privatized === 'true' || privatized === true
        };

        myPlant.growDiary.push(newEntry);
        await myPlant.save();

        return res.status(201).json(myPlant);
    } catch (error) {
        console.error('Lỗi thêm nhật ký phát triển:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const updateGrowDiaryEntry = async (req, res) => {
    try {
        const myPlantId = req.params.id;
        const entryId = req.params.entryId;
        const userId = req.user._id;
        
        const date = req.body?.date;
        const note = req.body?.note;
        const privatized = req.body?.privatized;

        const myPlant = await Plant.findOne({ _id: myPlantId, userId });
        if (!myPlant) {
            return res.status(404).json({ message: 'Cây của tôi không tìm thấy' });
        }

        const entry = myPlant.growDiary.id(entryId);
        if (!entry) {
            return res.status(404).json({ message: 'Mục nhật ký phát triển không tìm thấy' });
        }

        const photoFile = req.file || (req.files && req.files.find(f => f.fieldname === 'photo'));
        
        if (photoFile) {
            try {
                if (entry.photoId) {
                    await deleteFromCloudinary(entry.photoId);
                }

                const uploadResult = await uploadToCloudinary(
                    photoFile.buffer,
                    userId.toString(),
                    'diary'
                );
                entry.photoUrl = uploadResult.imageUrl;
                entry.photoId = uploadResult.imageId;
            } catch (uploadError) {
                console.error('Lỗi upload ảnh:', uploadError);
                return res.status(500).json({ message: 'Lỗi upload ảnh' });
            }
        }

        if (date) entry.date = date;
        if (note !== undefined) entry.note = note;
        if (privatized !== undefined) {
            entry.privatized = privatized === 'true' || privatized === true;
        }

        await myPlant.save();
        return res.status(200).json(myPlant);
    } catch (error) {
        console.error('Lỗi cập nhật mục nhật ký phát triển:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const deleteGrowDiaryEntry = async (req, res) => {
    try {
        const myPlantId = req.params.id;
        const entryId = req.params.entryId;
        const userId = req.user._id;

        const myPlant = await Plant.findOne({ _id: myPlantId, userId });
        if (!myPlant) {
            return res.status(404).json({ message: 'Cây của tôi không tìm thấy' });
        }

        const entry = myPlant.growDiary.id(entryId);
        if (!entry) {
            return res.status(404).json({ message: 'Mục nhật ký phát triển không tìm thấy' });
        }

        if (entry.photoId) {
            await deleteFromCloudinary(entry.photoId);
        }

        myPlant.growDiary.pull(entryId);
        await myPlant.save();

        return res.sendStatus(204);
    } catch (error) {
        console.error('Lỗi xóa mục nhật ký phát triển:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const getUserPlants = async (req, res) => {
    try {
        const userId = req.params.userId;
        const currentUserId = req.user._id;

        const isOwnProfile = userId === currentUserId.toString();

        const query = { userId };
        if (!isOwnProfile) {
            query.privatized = false;
        }

        const plants = await Plant.find(query)
            .sort({ createdAt: -1 })
            .select('-growDiary');

        return res.status(200).json(plants);
    } catch (error) {
        console.error('Lỗi lấy danh sách cây của người dùng:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};

export const getPublicPlantById = async (req, res) => {
    try {
        const plantId = req.params.id;
        const currentUserId = req.user._id;

        const plant = await Plant.findById(plantId);
        
        if (!plant) {
            return res.status(404).json({ message: 'Cây không tìm thấy' });
        }

        const isOwnPlant = plant.userId.toString() === currentUserId.toString();

        if (!isOwnPlant && plant.privatized) {
            return res.status(403).json({ message: 'Không có quyền truy cập cây này' });
        }

        if (!isOwnPlant && plant.growDiary) {
            plant.growDiary = plant.growDiary.filter(entry => !entry.privatized);
        }

        return res.status(200).json(plant);
    } catch (error) {
        console.error('Lỗi lấy thông tin cây:', error);
        return res.status(500).json({ message: 'Lỗi hệ thống' });
    }
};
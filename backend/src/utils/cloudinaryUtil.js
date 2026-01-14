import cloudinary from '../config/cloudinary.js';
import streamifier from 'streamifier';

/**
 * Upload ảnh lên Cloudinary từ buffer
 * @param {Buffer} buffer 
 * @param {String} folder 
 * @returns {Promise<Object>} 
 */
export const uploadToCloudinary = (buffer, folder = 'uploads') => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: folder,
                resource_type: 'auto',
                transformation: [
                    { quality: 'auto:best' },
                    { fetch_format: 'auto' }
                ]
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({
                        imageUrl: result.secure_url,
                        imageId: result.public_id
                    });
                }
            }
        );

        streamifier.createReadStream(buffer).pipe(uploadStream);
    });
};

/**
 * Xóa ảnh khỏi Cloudinary
 * @param {String} imageId - Public ID của ảnh
 * @returns {Promise<Boolean>}
 */
export const deleteFromCloudinary = async (imageId) => {
    try {
        await cloudinary.uploader.destroy(imageId);
        return true;
    } catch (error) {
        console.error('Lỗi xóa ảnh từ Cloudinary:', error);
        return false;
    }
};
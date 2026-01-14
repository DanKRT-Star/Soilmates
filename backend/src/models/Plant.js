import mongoose from "mongoose";

const GrowDiaryEntrySchema = new mongoose.Schema({
    date: {
        type: Date,
        required: true
    },
    note: {
        type: String,
        maxlength: 1000
    },
    photoUrl: {
        type: String
    },
    photoId: {
        type: String
    },
    privatized: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const PlantSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    privatized: {
        type: Boolean,
        default: false
    },
    imageUrl: {
        type: String
    },
    imageId: {
        type: String
    },
    description: {
        type: String,
        maxlength: 1000
    },
    growDiary: [
        GrowDiaryEntrySchema
    ]
    
}, { timestamps: true });

const Plant = mongoose.model('plants', PlantSchema);
export default Plant;
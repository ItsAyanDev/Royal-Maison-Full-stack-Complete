import mongoose from "mongoose";

const fragranceSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        slug: {
            type: String,
            required: true,
            trim: true,
            unique: true,
            lowercase: true
        },
        category: {
            type: String,
            required: true,
            trim: true
        },
        costPrice: {
            type: Number,
            min: 0,
            default: 0
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        volumeML: {
            type: Number,
            min: 1,
            default: 100,
            required: true
        },
        imageURL: {
            type: String,
            required: true,
        },
        imagePublicId: {
            type: String,
            default: ""
        },
        inStock: {
            type: Boolean,
            default: true
        },
        featured: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

const Fragrance = mongoose.model("Fragrance", fragranceSchema);

export default Fragrance;
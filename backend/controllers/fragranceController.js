import fs from "fs/promises";
import path from "path";
import Fragrance from "../models/Fragrance.js";

const parseBoolean = (value, fallback = false) => {
    if (typeof value === "boolean") return value;

    if (typeof value === "string") {
        const clean = value.trim().toLowerCase();
        if (clean === "true") return true;
        if (clean === "false") return false;
    }

    return fallback;
};

const toSlug = (text = "") =>
    text
        .toString()
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

export const createFragrance = async (req, resp) => {
    try {
        const { name, slug, category, costPrice, price, description, volumeML, inStock, featured } = req.body;

        if (!name || !slug || !category || price === undefined || !description) {
            return resp.status(400).json({
                success: false,
                message: "Name, slug, category, price, and description are required."
            });
        }

        if (!req.file) {
            return resp.status(400).json({
                success: false,
                message: "Perfume Image is required!"
            });
        }

        const numericCostPrice = costPrice === undefined || costPrice === "" ? 0 : Number(costPrice);
        if (Number.isNaN(numericCostPrice) || numericCostPrice < 0) {
            return resp.status(400).json({
                success: false,
                message: "Cost price must be a valid number greater than or equal to 0."
            });
        }

        const numericPrice = Number(price);
        if (Number.isNaN(numericPrice) || numericPrice < 0) {
            return resp.status(400).json({
                success: false,
                message: "Price must be a valid number greater than or equal to 0."
            });
        }

        const numericVolume = Number(volumeML);
        if (Number.isNaN(numericVolume) || numericVolume <= 0) {
            return resp.status(400).json({
                success: false,
                message: "Volume ML must be a valid number greater than 0."
            });
        }

        const cleanSlug = String(slug).trim().toLowerCase();
        const existingSlug = await Fragrance.findOne({ slug: cleanSlug });
        if (existingSlug) {
            return resp.status(400).json({
                success: false,
                message: "A Fragrance with this slug already exists."
            });
        }

        const imageURL = `/uploads/${req.file.filename}`;

        const fragrance = await Fragrance.create({
            name: String(name).trim(),
            slug: cleanSlug,
            category: String(category).trim(),
            costPrice: numericCostPrice,
            price: numericPrice,
            volumeML: numericVolume,
            description: String(description).trim(),
            imageURL,
            imagePublicId: "",
            inStock: parseBoolean(inStock, true),
            featured: parseBoolean(featured, false)
        });

        return resp.status(201).json({
            success: true,
            message: "Fragrance Created successfully.",
            fragrance,
        });
    } catch (error) {
        if (error.code === 11000) {
            return resp.status(400).json({
                success: false,
                message: "Duplicate slug. Please choose another slug."
            });
        }
        return resp.status(500).json({
            success: false,
            message: error.message || "failed to create fragrance."
        });
    }
};

export const getFragrances = async (req, resp) => {
    try {
        const fragrances = await Fragrance.find().sort({ createdAt: -1 });
        return resp.status(200).json({
            success: true,
            message: "Fragrances Fetched Successfully.",
            fragrances,
        });
    } catch (error) {
        return resp.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const updateFragrance = async (req, res, next) => {
    try {
        const { id } = req.params;
        const fragrance = await Fragrance.findById(id);

        if (!fragrance) {
            return res.status(404).json({ success: false, message: "Fragrance not found" });
        }

        const { name, slug, category, costPrice, price, volumeML, description, inStock, featured } = req.body;

        if (name !== undefined) {
            if (!String(name).trim()) {
                return res.status(400).json({ success: false, message: "Fragrance name cannot be empty" });
            }
            fragrance.name = String(name).trim();
        }

        if (slug !== undefined || name !== undefined) {
            const rawSlug = slug && String(slug).trim() ? slug : fragrance.name;
            const cleanSlug = toSlug(rawSlug);
            if (!cleanSlug) {
                return res.status(400).json({ success: false, message: "Valid slug is required" });
            }
            fragrance.slug = cleanSlug;
        }

        if (category !== undefined) {
            if (!String(category).trim()) {
                return res.status(400).json({ success: false, message: "Category cannot be empty" });
            }
            fragrance.category = String(category).trim();
        }

        if (costPrice !== undefined) {
            const parsedCostPrice = costPrice === "" ? 0 : Number(costPrice);
            if (!Number.isFinite(parsedCostPrice) || parsedCostPrice < 0) {
                return res.status(400).json({ success: false, message: "Cost price must be a valid non-negative number" });
            }
            fragrance.costPrice = parsedCostPrice;
        }

        if (price !== undefined) {
            const parsedPrice = Number(price);
            if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
                return res.status(400).json({ success: false, message: "Price must be a valid non-negative number" });
            }
            fragrance.price = parsedPrice;
        }

        if (volumeML !== undefined) {
            const parsedVolume = Number(volumeML);
            if (!Number.isFinite(parsedVolume) || parsedVolume <= 0) {
                return res.status(400).json({ success: false, message: "Volume (ML) must be greater than 0" });
            }
            fragrance.volumeML = parsedVolume;
        }

        if (description !== undefined) {
            fragrance.description = String(description).trim();
        }

        if (inStock !== undefined) {
            fragrance.inStock = inStock === true || inStock === "true";
        }

        if (featured !== undefined) {
            fragrance.featured = featured === true || featured === "true";
        }

        if (req.file) {
            const oldImageURL = fragrance.imageURL;
            fragrance.imageURL = `/uploads/${req.file.filename}`;

            if (oldImageURL && oldImageURL.startsWith("/uploads/")) {
                const oldFilePath = path.join(process.cwd(), oldImageURL.replace(/^\/+/, ""));
                await fs.unlink(oldFilePath).catch(() => null);
            }
        }

        const updatedFragrance = await fragrance.save();

        return res.status(200).json({
            success: true,
            message: "Fragrance updated successfully",
            fragrance: updatedFragrance,
        });
    } catch (error) {
        if (error?.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A fragrance with this slug already exists",
            });
        }
        next(error);
    }
};

export const deleteFragrance = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedFragrance = await Fragrance.findByIdAndDelete(id);

        if (!deletedFragrance) {
            return res.status(404).json({ success: false, message: "Fragrance not found" });
        }

        if (deletedFragrance.imageURL && deletedFragrance.imageURL.startsWith("/uploads/")) {
            const filePath = path.join(process.cwd(), deletedFragrance.imageURL.replace(/^\/+/, ""));
            await fs.unlink(filePath).catch(() => null);
        }

        return res.status(200).json({
            success: true,
            message: "Fragrance deleted successfully",
            deletedId: deletedFragrance._id,
        });
    } catch (error) {
        next(error);
    }
};
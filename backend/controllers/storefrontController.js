import Fragrance from "../models/Fragrance.js";
import StorefrontConfig from "../models/Storefrontconfig.js";

export const getStorefront = async (req, res) => {
  try {
    let config = await StorefrontConfig.findOne({ key: "main" })
      .populate("signatureSectionIds")
      .populate("newArrivalsSectionIds")
      .populate("exploreCenterId")
      .populate("navbarSpotlightId");

    if (!config) {
      config = await StorefrontConfig.create({ key: "main" });
    }

    const fragrances = await Fragrance.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      config,
      fragrances,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to load storefront settings",
    });
  }
};

export const updateStorefront = async (req, res) => {
  try {
    const { signatureSectionIds = [], newArrivalsSectionIds = [], exploreCenterId = null, navbarSpotlightId = null, } = req.body;

    const updated = await StorefrontConfig.findOneAndUpdate(
      { key: "main" },
      {
        signatureSectionIds: Array.isArray(signatureSectionIds) ? signatureSectionIds.slice(0, 4) : [],
        newArrivalsSectionIds: Array.isArray(newArrivalsSectionIds) ? newArrivalsSectionIds.slice(0, 4) : [],
        exploreCenterId: exploreCenterId || null,
        navbarSpotlightId: navbarSpotlightId || null,
      },
      { new: true, upsert: true }
    ).populate("signatureSectionIds").populate("newArrivalsSectionIds").populate("exploreCenterId").populate("navbarSpotlightId");

    res.status(200).json({
      success: true,
      message: "Storefront placement updated",
      config: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to update storefront settings",
    });
  }
};
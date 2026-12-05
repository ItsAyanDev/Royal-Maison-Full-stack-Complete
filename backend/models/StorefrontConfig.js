import mongoose from "mongoose";

const storefrontConfigSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "main",
      unique: true,
    },
    signatureSectionIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Fragrance",
      },
    ],
    newArrivalsSectionIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Fragrance",
      },
    ],
    exploreCenterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Fragrance",
      default: null,
    },
    navbarSpotlightId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Fragrance",
      default: null,
    },
  },
  { timestamps: true }
);

const StorefrontConfig = mongoose.model("StorefrontConfig", storefrontConfigSchema);
export default StorefrontConfig;
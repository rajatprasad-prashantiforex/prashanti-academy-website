import mongoose, { Schema, models, model } from "mongoose";

const RegistrationSchema = new Schema(
  {
    uid: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },

    webinarSlug: { type: String, default: "stock-market-analysis" },
    webinarDate: { type: String, default: "2027-01-03T11:00:00+05:30" },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    amount: { type: Number, default: 99 },
    transactionId: { type: String, sparse: true, unique: true },

    utm: {
      source: { type: String, default: "website" },
      medium: { type: String, default: "" },
      campaign: { type: String, default: "" },
      term: { type: String, default: "" },
      content: { type: String, default: "" },
    },

    eventSourceUrl: { type: String, default: "" },
    paidAt: { type: Date },

    // Future automation & webhook fields
    unpaidReminderSent: { type: Boolean, default: false },
    confirmationSent: { type: Boolean, default: false },
    promoResponse: {
      type: String,
      enum: ["none", "interested", "not_interested"],
      default: "none",
    },
  },
  { timestamps: true, collection: "webinar_registrations", }
);

export const Registration =
  models.Registration || model("Registration", RegistrationSchema);

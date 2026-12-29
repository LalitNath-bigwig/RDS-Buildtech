import mongoose from "mongoose";
import { services } from "@/content/data";
import { statuses } from "@/lib/lead-options";

const serviceNames = [...services.map((s) => s.title), "Not sure yet"];

const isPhone = (v) => {
  const digits = v.replace(/\D/g, "").length;
  return /^[\d\s()+.-]+$/.test(v) && digits >= 10 && digits <= 15;
};

// One enquiry from the website form.
const leadSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: "Please enter your name.", maxlength: [100, "Please shorten the name."] },
    phone: {
      type: String,
      trim: true,
      required: "Please enter your phone number.",
      validate: [isPhone, "Please enter a phone number with at least 10 digits."],
    },
    email: {
      type: String,
      trim: true,
      default: "",
      maxlength: [200, "Please shorten the email address."],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please check the email address."],
    },
    service: { type: String, required: "Please select a service.", enum: { values: serviceNames, message: "Please select a service." } },
    location: { type: String, trim: true, default: "", maxlength: [200, "Please shorten the property location."] },
    plotSize: { type: String, trim: true, default: "", maxlength: [100, "Please shorten the plot size."] },
    message: { type: String, trim: true, default: "", maxlength: [3000, "Please shorten the message."] },
    source: { type: String, trim: true, default: "Website", maxlength: 100 }, // the page the form was sent from
    status: { type: String, enum: statuses, default: "New" },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

export default mongoose.models.Lead || mongoose.model("Lead", leadSchema);

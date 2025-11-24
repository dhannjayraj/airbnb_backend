import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    startDate: Date,
    endDate: Date,
    totalPrice: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);

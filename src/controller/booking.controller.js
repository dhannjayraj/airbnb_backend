import Booking from "../models/booking.model.js";

export const createBooking = async (req, res) => {
  try {
    const { property, startDate, endDate, totalPrice } = req.body;

    const booking = await Booking.create({
      property,
      user: req.user.id,
      startDate,
      endDate,
      totalPrice,
    });

    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

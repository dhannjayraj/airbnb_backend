import Property from "../models/property.model.js";

export const createProperty = async (req, res) => {
  try {
    const { title, description, pricePerNight, location } = req.body;

    const property = await Property.create({
      title,
      description,
      pricePerNight,
      location,
      owner: req.user.id,
    });
    console.log("property----->",property)
    res.json(property);
  } catch (err) {
    console.log("err------>", err)
    res.status(500).json({ message: err.message });
  }
};

export const getAllProperties = async (req, res) => {
  const props = await Property.find().populate("owner");
  console.log("props------->", props)
  res.json(props);
};

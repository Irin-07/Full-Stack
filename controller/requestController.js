const Request = require("../model/requestModel");
const Donor = require("../model/donorModel");

// POST – create request + find matching donors
exports.createRequest = async (req, res) => {
  try {
    const { name, phone, email, requiredGroup, location } = req.body;

    // 1️⃣ Save request
    const newRequest = new Request({
      name,
      phone,
      email,
      requiredGroup,
      location,
    });
    await newRequest.save();

    // 2️⃣ Find matching donors from Donor collection
    const matchedDonors = await Donor.find({
      bloodgroup: { $regex: requiredGroup, $options: "i" },
      place: { $regex: location, $options: "i" },
      available: "Yes",
    });

    // 3️⃣ Send both
    res.status(201).json({
      message: "Request created",
      matchedDonors,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to create request" });
  }
};

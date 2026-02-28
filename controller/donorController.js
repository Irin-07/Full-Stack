const Donor = require("../model/donorModel");

// Add Donor
exports.addDonor = async (req, res) => {
  try {
    const newDonor = new Donor(req.body);
    await newDonor.save();
    res.status(201).json(newDonor);
  } catch (err) {
    res.status(500).json({ error: "Failed to add donor" });
  }
};

// Get All Donors (with optional filters)
exports.getDonors = async (req, res) => {
  try {
    const { search } = req.query;
    console.log("Search query:", search);

    let query = {};
    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: "i" } },
          { place: { $regex: search, $options: "i" } },
          { bloodgroup: { $regex: search, $options: "i" } },
        ],
      };
    }

    const donors = await Donor.find(query);
    res.json(donors);
  } catch (err) {
    res.status(500).json({ error: "Failed to get donors" });
  }
};

// Update Donor
exports.updateDonor = async (req, res) => {
  try {
    const updated = await Donor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update donor" });
  }
};

// Delete Donor
exports.deleteDonor = async (req, res) => {
  try {
    await Donor.findByIdAndDelete(req.params.id);
    res.json({ message: "Donor deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete donor" });
  }
};

// exports.filterDonors = async (req, res) => {
//   try {
//     const { bloodgroup, place } = req.query;
//     let query = {};

//     if (bloodgroup) {
//       query.bloodgroup = bloodgroup;
//     }
//     if (place) {
//       query.place = place;
//     }

//     const donors = await Donor.find(query);
//     res.json(donors);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to filter donors" });
//   }
// };
// exports.filterDonors = async (req, res) => {
//   try {
//     const { search } = req.query;
//     let query = {};
//     if (!search) {
//       return res.status(400).json({ error: "Search query is required" });
//     }
//     query = {  $or: [
//         { name: { $regex: search, $options: "i" } },
//         { place: { $regex: search, $options: "i" } },
//         { bloodgroup: { $regex: search, $options: "i" } },
//       ], };
//     const donors = await Donor.find(query);

//     res.json(donors);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to filter donors" });
//   }
// };

// Filter donors by bloodgroup & place
exports.filterDonors = async (req, res) => {
  try {
    const { bloodgroup, place } = req.query;
    let query = {};

    if (bloodgroup) query.bloodgroup = { $regex: bloodgroup, $options: "i" };
    if (place) query.place = { $regex: place, $options: "i" };

    const donors = await Donor.find(query);
    res.json(donors);
  } catch (err) {
    res.status(500).json({ error: "Failed to filter donors" });
  }
};
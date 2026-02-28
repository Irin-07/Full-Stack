const express = require("express");
const router = express.Router();
const {
  addDonor,
  getDonors,
  updateDonor,
  deleteDonor,
  filterDonors
} = require("../controller/donorController");

router.post("/post", addDonor);              // POST → Add donor
router.get("/g", getDonors);              // GET → All donors
router.put("/:id", updateDonor);         // PUT → Update by ID
router.delete("/:id", deleteDonor);      // DELETE → Delete by ID
router.get("/filters",filterDonors);
module.exports = router;
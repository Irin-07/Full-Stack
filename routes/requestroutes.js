const express = require("express");
const router = express.Router();
const { createRequest } = require("../controller/requestController");

router.post("/request", createRequest);

module.exports = router;
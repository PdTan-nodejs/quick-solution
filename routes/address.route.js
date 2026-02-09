const express = require("express");
const router = express.Router();
const controller = require("../controllers/address.controller");

router.get("/search", controller.searchAddress);

module.exports = router;

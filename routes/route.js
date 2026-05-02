const express = require("express");
const router = express.Router();
const {
  shorturl,
  redirect,
  update
} = require("../controllers/urlc");
router.post("/shorturl", shorturl);

router.get("/:shortid", redirect);

router.patch("/:shortid", update);

module.exports = router;
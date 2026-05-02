const Url = require("../models/url");
const shortid = require("shortid");

// POST /shorturl
exports.createShortUrl = async (req, res) => {
  try {
    const { longUrl } = req.body;

    if (!longUrl) {
      return res.status(400).json({ error: "URL required" });
    }

    // check if already exists
    let existing = await Url.findOne({ longUrl });
    if (existing) {
      return res.json({
        shortUrl: `http://localhost:5000/${existing.shortCode}`
      });
    }

    const shortCode = shortid.generate();

    const newUrl = new Url({ longUrl, shortCode });
    await newUrl.save();

    res.json({
      shortUrl: `http://localhost:5000/${shortCode}`
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// GET /:shortid
exports.redirectUrl = async (req, res) => {
  try {
    const url = await Url.findOneAndUpdate(
      { shortCode: req.params.shortid },
      { $inc: { clicks: 1 } },
      { new: true }
    );

    if (!url) {
      return res.status(404).json({ error: "URL not found" });
    }

    res.redirect(url.longUrl);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// PATCH /:shortid
exports.updateUrl = async (req, res) => {
  try {
    const { longUrl, clicks } = req.body;

    let updateFields = {};

    if (longUrl) updateFields.longUrl = longUrl;
    if (clicks !== undefined) updateFields.clicks = clicks;

    const updated = await Url.findOneAndUpdate(
      { shortCode: req.params.shortid },
      { $set: updateFields },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "URL not found" });
    }

    res.json({
      message: "Updated successfully",
      data: updated
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const User = require("../models/User");

router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate("wishlist");
    res.json(user.wishlist);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/:productId", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const exists = user.wishlist.some(
      (id) => id.toString() === req.params.productId
    );

    if (exists) {
      user.wishlist = user.wishlist.filter(
        (id) => id.toString() !== req.params.productId
      );
    } else {
      user.wishlist.push(req.params.productId);
    }

    await user.save();
    res.json({ wishlist: user.wishlist, added: !exists });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

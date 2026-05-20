const express = require("express");

const router = express.Router();

const User = require("../models/User");

router.get("/users", async (req, res) => {
  const users = await User.find();
  res.send(users);
});

router.post("/adduser", async (req, res) => {
  const newUser = new User(req.body);
  await newUser.save();
  res.send("User saved");
});

router.put("/updateuser/:id", async (req, res) => {
  const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.send(updatedUser);
});

router.delete("/deleteuser/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.send("User deleted!");
});

module.exports = router;

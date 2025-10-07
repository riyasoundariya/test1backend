// const express = require("express");
// const router = express.Router();
// const User = require("../models/User");

// router.post("/", async (req, res) => {
//   try {
//     const { name, age, email } = req.body;

//     if (!name || !age || !email) {
//       return res.status(400).json({ error: "All fields are required." });
//     }

    
//     if (!/^[A-Za-z\s]+$/.test(name)) {
//       return res.status(400).json({ error: "Name must contain only letters." });
//     }
//     if (typeof age !== "number" || age <= 0 || age > 120) {
//       return res.status(400).json({ error: "Age must be a number between 1 and 120." });
//     }
//     if (!/^[\w.%+-]+@gmail\.com$/.test(email)) {
//       return res.status(400).json({ error: "Email must be a valid @gmail.com address." });
//     }

    
//     const existing = await User.findOne({ email });
//     if (existing) {
//       return res.status(400).json({ error: "Email already exists." });
//     }

//     const newUser = new User({ name, age, email });
//     await newUser.save();
//     res.json({ message: "User added successfully.", user: newUser });

//   } catch (err) {
//     console.error("Save error:", err);
//     res.status(500).json({ error: "Server error. Please try again." });
//   }
// });


// router.get("/get", async (req, res) => {
//   try {
//     const users = await User.find();
//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ error: "Server error." });
//   }
// });


// router.put("/:id", async (req, res) => {
//   try {
//     const { name, age, email } = req.body;

//     if (!name || !age || !email) {
//       return res.status(400).json({ error: "All fields are required." });
//     }

//     const existing = await User.findOne({ email, _id: { $ne: req.params.id } });
//     if (existing) {
//       return res.status(400).json({ error: "Email already exists." });
//     }

//     const updatedUser = await User.findByIdAndUpdate(
//       req.params.id,
//       { name, age, email },
//       { new: true, runValidators: true }
//     );

//     res.json({ message: "User updated successfully.", user: updatedUser });

//   } catch (err) {
//     console.error("Update error:", err);
//     res.status(500).json({ error: "Server error. Please try again." });
//   }
// });


// router.delete("/:id delete", async (req, res) => {
//   try {
//     await User.findByIdAndDelete(req.params.id);
//     res.json({ message: "User deleted successfully." });
//   } catch (err) {
//     console.error("Delete error:", err);
//     res.status(500).json({ error: "Server error. Please try again." });
//   }
// });

// module.exports = router;


const express = require("express");
const router = express.Router();
const User = require("../models/User");


router.post("/", async (req, res) => {
  try {
    const { name, age, email } = req.body;

    if (!name || !age || !email) {
      return res.status(400).json({ error: "All fields are required." });
    }

    if (!/^[A-Za-z\s]+$/.test(name)) {
      return res.status(400).json({ error: "Name must contain only letters." });
    }

    if (typeof age !== "number" || age <= 0 || age > 120) {
      return res.status(400).json({ error: "Age must be between 1 and 120." });
    }

    if (!/^[\w.%+-]+@gmail\.com$/.test(email)) {
      return res.status(400).json({ error: "Email must be a valid @gmail.com address." });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: "Email already exists." });
    }

    const newUser = new User({ name, age, email });
    await newUser.save();

    res.json({ message: "User added successfully.", user: newUser });
  } catch (err) {
    console.error("Save error:", err);
    res.status(500).json({ error: "Server error. Please try again." });
  }
});

router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ error: "Server error." });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const { name, age, email } = req.body;

    if (!name || !age || !email) {
      return res.status(400).json({ error: "All fields are required." });
    }

    const existing = await User.findOne({ email, _id: { $ne: req.params.id } });
    if (existing) {
      return res.status(400).json({ error: "Email already exists." });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, age, email },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found." });
    }

    res.json({ message: "User updated successfully.", user: updatedUser });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ error: "Server error. Please try again." });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ error: "User not found." });
    }
    res.json({ message: "User deleted successfully." });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ error: "Server error. Please try again." });
  }
});

module.exports = router;


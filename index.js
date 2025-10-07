// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const bodyParser = require("body-parser");

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// mongoose.connect("mongodb://127.0.0.1:27017/merncrud", {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log("MongoDB Connected"))
// .catch((err) => console.log(err));


// const userRoutes = require("./routes/userRoutes");
// app.use("/api/users", userRoutes);

// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(` Server running on port ${PORT}`);
// });


// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const app = express();
// const PORT = 5000

// app.use(cors());
// app.use(express.json());


// mongoose.connect("mongodb://127.0.0.1:27017/merncrud", {
//   useNewUrlParser: true,
//   useUnifiedTopology: true
// })
// .then(() => console.log("MongoDB connected"))
// .catch(err => console.log(err));


// const userSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   age: { type: Number, required: true },
//   email: { type: String, required: true }
// });

// const User = mongoose.model("User", userSchema);


// app.get("/api/users", async (req, res) => {
//   const users = await User.find();
//   res.json(users);
// });

// app.post("/api/users", async (req, res) => {
//   const { name, age, email } = req.body;
//   if (!name || !age || !email) return res.status(400).json({ error: "All fields required" });

//   try {
//     const newUser = await User.create({ name, age, email });
//     res.json({ message: "User added successfully", user: newUser });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.put("/api/users/:id", async (req, res) => {
//   const { id } = req.params;
//   const { name, age, email } = req.body;

//   try {
//     await User.findByIdAndUpdate(id, { name, age, email });
//     res.json({ message: "User updated successfully" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.delete("/api/users/:id", async (req, res) => {
//   const { id } = req.params;
//   try {
//     await User.findByIdAndDelete(id);
//     res.json({ message: "User deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));



const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();


app.use(cors());
app.use(express.json()); 

mongoose
  .connect("mongodb+srv://riya:riya@cluster0.flvbtmp.mongodb.net/merncrud", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(" MongoDB Connection Error:", err));


const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);


app.get("/", (req, res) => {
  res.send(" Backend Server is Running!");
});

const PORT = 10000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));

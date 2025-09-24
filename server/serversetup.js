/*import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8000;

// Use your database name directly in the MongoDB URL
const MONGOURL = process.env.MONGO_URL || "mongodb://localhost:27017/6thsemise";

mongoose.connect(MONGOURL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("Database '6thsemise' connected successfully.");
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
  })
  .catch(err => console.error("Database connection failed:", err.message));

  //define user schema 
  const userSchema =new mongoose.Schema({
    name:String, 
    age:Number,
  })

  //create amongoose model caled"usermodel"based on the userSchema
  const UserModel =mongoose.model("mongoconnect",userSchema,"mongoconnect");

 // route to get users 
 app.get("/getUsers",async(req,res)=>{

  //await fetching all user data  from the database using the usermodel
  const userData =await UserModel.find();

  //
  res.json(userData);
 }) 
 const express = require('express');
const app = express();
app.use(express.json());

let crops = [
  { id: 1, name: 'Wheat' },
  { id: 2, name: 'Rice' }
];

// GET
app.get('/crops', (req, res) => {
  res.json(crops);
});

// POST
app.post('/crops', (req, res) => {
  const newCrop = { id: crops.length + 1, name: req.body.name };
  crops.push(newCrop);
  res.status(201).json(newCrop);
});

// PUT
app.put('/crops/:id', (req, res) => {
  const crop = crops.find(c => c.id === parseInt(req.params.id));
  if (!crop) return res.status(404).send('Crop not found');
  crop.name = req.body.name;
  res.json(crop);
});

// DELETE
app.delete('/crops/:id', (req, res) => {
  crops = crops.filter(c => c.id !== parseInt(req.params.id));
  res.status(204).send();
});

app.listen(3000, () => console.log('Server running on http://localhost:8000'));
*/

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8000;
const MONGOURL = process.env.MONGO_URL || "mongodb://localhost:27017/6thsemise";

// ✅ Connect to MongoDB
mongoose.connect(MONGOURL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Database '6thsemise' connected successfully."))
  .catch(err => console.error("Database connection failed:", err.message));

// ✅ Define Mongoose Schema and Model
const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
});

const UserModel = mongoose.model("mongoconnect", userSchema, "mongoconnect");

// ✅ Route to get users from MongoDB
app.get("/getUsers", async (req, res) => {
  try {
    const userData = await UserModel.find();
    res.json(userData);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// ✅ In-memory crop data
let crops = [
  { id: 1, name: 'Wheat' },
  { id: 2, name: 'Rice' }
];

// ✅ GET crops
app.get('/crops', (req, res) => {
  res.json(crops);
});

// ✅ POST crop
app.post('/crops', (req, res) => {
  const newCrop = { id: crops.length + 1, name: req.body.name };
  crops.push(newCrop);
  res.status(201).json(newCrop);
});

// ✅ PUT crop
app.put('/crops/:id', (req, res) => {
  const crop = crops.find(c => c.id === parseInt(req.params.id));
  if (!crop) return res.status(404).send('Crop not found');
  crop.name = req.body.name;
  res.json(crop);
});

// ✅ DELETE crop
app.delete('/crops/:id', (req, res) => {
  crops = crops.filter(c => c.id !== parseInt(req.params.id));
  res.status(204
  
  ).send();
});

// ✅ Start server
app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));

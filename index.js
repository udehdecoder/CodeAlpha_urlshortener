
const mongoose = require('mongoose');
const connectDB = require("./config/database")

const PORT = process.env.PORT || 5000;

const express = require('express');
const app = express()
const router = express.Router();
const validUrl = require('valid-url');
const { nanoid } = require('nanoid');
const shortenRoute = require("./route/shortenRoute")
require("dotenv").config()
app.use(express.json());
// const Url = require('../models/Url');


// app.use(express.json())

// app.get("/", (req, res) =>{
//     res.status(200).json("URL SHORTENER API IS WORKING")
// })
app.use("/", shortenRoute)

app.listen(PORT, () =>{
    console.log("URL shortener is running on ", process.env.PORT)
})




connectDB()
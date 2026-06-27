
const mongoose = require('mongoose');
const connectDB = require("./config/database")

const PORT = process.env.PORT || 5000;

const express = require('express');
const app = express.json()
const router = express.Router();
const validUrl = require('valid-url');
const { nanoid } = require('nanoid');
// const Url = require('../models/Url');


app.use(express.json())

app.get("/", (req, res) =>{
    res.status("URL SHORTENER API IS WORKING")
})

app.listen(PORT, () =>{
    console.log("URL shortener is running")
})




connectDB()
const express = require("express")
const router = express.Router()
const {shorten, getshortenUrl} = require("../controllers/shortenController")

router.get("/:code", getshortenUrl)
router.post("/shorten", shorten)



module.exports = router;
const express = require("express")
const urlModel = require("../model/urlModel")
const validUrl = require('valid-url');
const { nanoid } = require('nanoid');

exports.shorten = async(req, res) =>{

    console.log(process.env.BASE_URL)
    const {longUrl} = req.body
    const baseUrl = process.env.BASE_URL
    if (!validUrl.isUri(baseUrl)){
        return res.status(400).json({
            sucess: false, 
            error: " error: 'Internal Server configuration error (Invalid Base URL)"})
    }

    if (!validUrl.isUri(longUrl)){
        return res.status(400).json({
            sucess: false,
            message: "invalid original URL string profile"
        })
    }
    try{
        let url = await urlModel.findOne({longUrl})
        if (url){
            return res.status(200).json(url)
        }
        const urlId = nanoid(6);
        const shortUrl = `${baseUrl}/${urlId}`

        const newUrl = new urlModel({
            longUrl,
            shortUrl,
            urlId,
            date: new Date()
        })
        await newUrl.save()
        return res.status(200).json(
            {
                sucess: true,
                newUrl
            }
        )

    }
    catch(error){
        console.log(error)
        res.status(500).json({
            sucess: false,
            message: "something happened, Try again"
        })
    }

}

exports.getshortenUrl = async (req, res) =>{
    try{
        const {code} = req.params
        const url = await urlModel.findOne({urlId: code})
        if (url){
            return res.redirect(url.longUrl)
        }
           res.status(404).json({
                sucess: false,
                message: "NO URL registry found for this link variant"
            })
        //found! execute redirect
    }
    catch(error){
        console.log(error)
        res.status(500).json({
            sucess: false,
            message: "Server redirection exception encountered"
        })
    }
}
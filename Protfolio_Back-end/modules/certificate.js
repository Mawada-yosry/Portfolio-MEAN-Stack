const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true
    },

    organization:{
        type:String,
        required:true
    },

    issueDate:{
        type:String,
        required:true
    },

    image:{
        type:String,
        required:true
    }

},{
    timestamps:true
});

const Certificate = mongoose.model('Certificate',certificateSchema);



router.post('/',async(req,res)=>{

    const myCertificate = await Certificate.create(req.body);

    res.status(201).json(myCertificate);

});



router.get('/',async(req,res)=>{

    const myCertificates = await Certificate.find({});

    res.status(200).json(myCertificates);

});



router.get('/:id',async(req,res)=>{

    const id = req.params.id;

    const myCertificate = await Certificate.findById(id);

    res.status(200).json(myCertificate);

});



router.put('/:id',async(req,res)=>{

    const {
        title,
        organization,
        issueDate,
        image
    } = req.body;

    const myCertificate = await Certificate.findByIdAndUpdate(
        req.params.id,
        {
            title,
            organization,
            issueDate,
            image
        },
        {new:true}
    );

    res.status(200).json(myCertificate);

});



router.delete('/:id',async(req,res)=>{

    const id = req.params.id;

    const myCertificate = await Certificate.findByIdAndDelete(id);

    res.status(200).json(myCertificate);

});

module.exports = router;
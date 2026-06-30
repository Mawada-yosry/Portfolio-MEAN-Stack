const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const cvSchema = new mongoose.Schema({

    fileName:{
        type:String,
        required:true
    },

    fileURL:{
        type:String,
        required:true
    }

},{
    timestamps:true
});

const CV = mongoose.model('CV',cvSchema);



router.post('/',async(req,res)=>{

    const myCV = await CV.create(req.body);

    res.status(201).json(myCV);

});



router.get('/',async(req,res)=>{

    const myCVs = await CV.find({});

    res.status(200).json(myCVs);

});



router.get('/:id',async(req,res)=>{

    const id = req.params.id;

    const myCV = await CV.findById(id);

    res.status(200).json(myCV);

});



router.put('/:id',async(req,res)=>{

    const {
        fileName,
        fileURL
    } = req.body;

    const myCV = await CV.findByIdAndUpdate(
        req.params.id,
        {
            fileName,
            fileURL
        },
        {new:true}
    );

    res.status(200).json(myCV);

});



router.delete('/:id',async(req,res)=>{

    const id = req.params.id;

    const myCV = await CV.findByIdAndDelete(id);

    res.status(200).json(myCV);

});

module.exports = router;
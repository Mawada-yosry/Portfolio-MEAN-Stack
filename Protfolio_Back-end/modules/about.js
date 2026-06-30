const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const aboutSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    title:{
        type:String,
        required:true
    },

    description:{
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

const About = mongoose.model('About',aboutSchema);




router.post('/',async(req,res)=>{

    const myAbout = await About.create(req.body);

    res.status(201).json(myAbout);

});




router.get('/',async(req,res)=>{

    const myAbout = await About.find({});

    res.status(200).json(myAbout);

});




router.get('/:id',async(req,res)=>{

    const id = req.params.id;

    const myAbout = await About.findById(id);

    res.status(200).json(myAbout);

});


router.put('/:id',async(req,res)=>{

    const {name,title,description,image} = req.body;

    const myAbout = await About.findByIdAndUpdate(
        req.params.id,
        {name,title,description,image},
        {new:true}
    );

    res.status(200).json(myAbout);

});


 

router.delete('/:id',async(req,res)=>{

    const id = req.params.id;

    const myAbout = await About.findByIdAndDelete(id);

    res.status(200).json(myAbout);

});

module.exports = router;
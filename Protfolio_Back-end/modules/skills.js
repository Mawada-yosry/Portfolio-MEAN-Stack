const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    percentage:{
        type:Number,
        required:true
    }

},{
    timestamps:true
});

const Skill = mongoose.model('Skill',skillSchema);




router.post('/',async(req,res)=>{

    const mySkill = await Skill.create(req.body);

    res.status(201).json(mySkill);

});



router.get('/',async(req,res)=>{

    const mySkills = await Skill.find({});

    res.status(200).json(mySkills);

});



router.get('/:id',async(req,res)=>{

    const id = req.params.id;

    const mySkill = await Skill.findById(id);

    res.status(200).json(mySkill);

});



router.put('/:id',async(req,res)=>{

    const {name,percentage} = req.body;

    const mySkill = await Skill.findByIdAndUpdate(
        req.params.id,
        {name,percentage},
        {new:true}
    );

    res.status(200).json(mySkill);

});



router.delete('/:id',async(req,res)=>{

    const id = req.params.id;

    const mySkill = await Skill.findByIdAndDelete(id);

    res.status(200).json(mySkill);

});

module.exports = router;
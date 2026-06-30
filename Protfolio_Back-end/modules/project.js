const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({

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
    },

    githubLink:{
        type:String,
        required:true
    },

    liveLink:{
        type:String,
        required:true
    },

    technologies:{
        type:[String],
        required:true
    }

},{
    timestamps:true
});

const Project = mongoose.model('Project',projectSchema);



router.post('/',async(req,res)=>{

    const myProject = await Project.create(req.body);

    res.status(201).json(myProject);

});



router.get('/',async(req,res)=>{

    const myProjects = await Project.find({});

    res.status(200).json(myProjects);

});



router.get('/:id',async(req,res)=>{

    const id = req.params.id;

    const myProject = await Project.findById(id);

    res.status(200).json(myProject);

});




router.put('/:id',async(req,res)=>{

    const {
        title,
        description,
        image,
        githubLink,
        liveLink,
        technologies
    } = req.body;

    const myProject = await Project.findByIdAndUpdate(
        req.params.id,
        {
            title,
            description,
            image,
            githubLink,
            liveLink,
            technologies
        },
        {new:true}
    );

    res.status(200).json(myProject);

});




router.delete('/:id',async(req,res)=>{

    const id = req.params.id;

    const myProject = await Project.findByIdAndDelete(id);

    res.status(200).json(myProject);

});

module.exports = router;
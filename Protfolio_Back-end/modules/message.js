const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true
    },

    subject:{
        type:String,
        required:true
    },

    message:{
        type:String,
        required:true
    }

},{
    timestamps:true
});

const Message = mongoose.model('Message',messageSchema);



router.post('/',async(req,res)=>{

    const myMessage = await Message.create(req.body);

    res.status(201).json(myMessage);

});



router.get('/',async(req,res)=>{

    const myMessages = await Message.find({});

    res.status(200).json(myMessages);

});



router.get('/:id',async(req,res)=>{

    const id = req.params.id;

    const myMessage = await Message.findById(id);

    res.status(200).json(myMessage);

});



router.put('/:id',async(req,res)=>{

    const {
        name,
        email,
        subject,
        message
    } = req.body;

    const myMessage = await Message.findByIdAndUpdate(
        req.params.id,
        {
            name,
            email,
            subject,
            message
        },
        {new:true}
    );

    res.status(200).json(myMessage);

});



router.delete('/:id',async(req,res)=>{

    const id = req.params.id;

    const myMessage = await Message.findByIdAndDelete(id);

    res.status(200).json(myMessage);

});

module.exports = router;
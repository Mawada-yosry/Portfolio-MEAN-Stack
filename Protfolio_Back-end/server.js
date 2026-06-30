const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

const port = process.env.PORT || 5000;

const aboutRouter = require('./modules/about');
const projectRouter = require('./modules/project');
const skillRouter = require('./modules/skills');
const certificateRouter = require('./modules/certificate');
const messageRouter = require('./modules/message');
const cvRouter = require('./modules/cv');

app.use(cors());
app.use(express.json());

app.use('/about',aboutRouter);
app.use('/project',projectRouter);
app.use('/skills',skillRouter);
app.use('/certificate',certificateRouter);
app.use('/message',messageRouter);
app.use('/cv',cvRouter);


mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log('Connected To MongoDB');
})
.catch((err)=>{
    console.log(err);
});

app.use((req,res)=>{
    res.status(404).send('not found');
});

app.listen(port,()=>{
    console.log(`Server Started At Port ${port}`);
});
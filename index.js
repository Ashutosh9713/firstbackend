// bs ek tarika hai express ko import karne ka

// import express from 'express'; // for ES6 module 
const express = require('express');

// to use .env file
require('dotenv').config()

//express app create kro
const app = express()

 

app.get('/', (req, res) => {
  res.send('Hello World! this is the main page')
})

app.get('/about', (req, res) => {
  res.send('Hello this is about page')
})
app.get('/login', (req, res) => {
  res.send('<h1>please login here</h1>')
})

app.get('/youtube',(req,res)=>{
    res.send("this is youtube page")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})

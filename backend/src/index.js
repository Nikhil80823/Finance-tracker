// require('dotenv').config({path: './env'})

import dotenv from "dotenv"
import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";
import connectDB from "./db/index.js";
import {app} from "../src/app.js"

dotenv.config({
  path: "./.env"
})
const port = process.env.PORT || 8000;


connectDB()
.then(() => {
  app.on("error",(error) =>{
    console.log("ERR: ", error);
    throw error
  })
  app.listen(port, () =>{
    console.log(`Server is running at port ${port}`)
  })
})
.catch((err) =>{
  console.log("MONGO db Connection Failed !!!", err)
})









/*

import express from "express"
const app = express()

(async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
    app.on("errror", (error) =>{
      console.log("ERRR: ", error);
      throw error
    })

    app.listen(process.env.PORT,() =>{
      console.log(`App is listening on port ${process.env.PORT}`)
    })
  } catch (error) {
    console.error("ERROR: ", error)
    throw error
  }
})()
  */
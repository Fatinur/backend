import mongoose from "mongoose";
import {DB_NAME} from "./constants.js"
import express from "express" ;
import dotenv from "dotenv";

dotenv.config();

const app = express();


;(async () => {
    try{
    await  mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
   app.on("error", (error) => {
    console.log("err:", error);
    throw error;
});
    app.listen(process.env.PORT , () => {
          console.log(`app is listening on ${process.env.PORT}`) 
    })
    } catch(error){
console.error("ERROR:" , error)
    }
})()
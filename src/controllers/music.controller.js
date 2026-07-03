const musicModel = require("../models/music.model");
const jwt = require("jsonwebtoken");

//u have to makeit protected.check the role of the user from the token and then allow only artist to create music
async function createMusic( req,res){

    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message: "unauthorized"})
    }
    try{

       const decoded =  jwt.verify(token,process.env.JWT_SECRET)

       if(decoded.role !== "artist"){
        return res.status(403).json({message: "u dont have have access to create music"})
       }


    }catch(error){
        return res.status(401).json({message: "unauthorized"})
    }

    const {title} = req.body;
    const file = req.file;

}
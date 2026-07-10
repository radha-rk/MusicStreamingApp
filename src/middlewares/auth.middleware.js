const jwt = require("jsonwebtoken");

async function authArtist(req,res,next){ 
   const token = req.cookies.token;
       if(!token){
           return res.status(401).json({message: "unauthorized"})
       }
       try{
   
          const decoded =  jwt.verify(token,process.env.JWT_SECRET)
   
          if(decoded.role !== "artist"){
           return res.status(403).json({message: "u dont have have access to create music"})
          }

          //middleware can also helps to modify data in the request object. so we can add the decoded user info to the request object and then access it in the controller
            req.user = decoded;

          next()
      
}catch(error){
    console.log(error);
    return res.status(401).json({message: "unauthorized"})
}   
}

async function authUser(req,res,next){
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message: "unauthorized"})
    }
    try{

        const decoded =  jwt.verify(token,process.env.JWT_SECRET)

        if(decoded.role !== "user" ){
         return res.status(403).json({message: "u dont have have access to this route"})
        }
        req.user = decoded;
        next()

    }catch(err){
        console.log(err);
        return res.status(401).json({message: "unauthorized"})
    }
}  
module.exports = { authArtist, authUser} 
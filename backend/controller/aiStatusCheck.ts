import { type Response,type Request } from "express"
import { cacheModel } from "../Services/mongoDB.js";
export const getStatus = async (req:Request,res:Response)=>{
  const userName = req.params.user;
  if(!userName){
    return res.send(400).send({
        message:"sent invalid username",
        status:false
    })
  }
  
  try{
    const query = await cacheModel.findOne({userId:userName});
    if(!query){
     return  res.status(401).send({
        status:false,
        memssage:"Could not connect to cache"
      })
    }
    
    const isDataAvailable = query &&  (
        query.analysis.length > 0 ||
        query.mistakes.length > 0 ||
        query.tips.length > 0
    );
    if(isDataAvailable){
      return res.status(200).send({
        message:"data found",
        status:true
      })
    }
  }catch(err){
    res.status(402).send({
        message:"could not check status right now",
        status:false
    })
  }

  return res.send(402).send({
    message: "could not find data ",
    status:false
  })


}
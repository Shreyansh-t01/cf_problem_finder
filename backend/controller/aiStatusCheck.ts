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
    const userDetails = query.userDetails;
    const isDataAvailable = userDetails.aiResponse &&  (
        userDetails.aiResponse.analysisOfUser.length > 0 ||
        userDetails.aiResponse.mistakesUserMade.length > 0 ||
        userDetails.aiResponse.adviceUser.length > 0
    );
  }catch(err){
    res.status(402).send({
        message:"could not check status right now",
        status:false
    })
  }


}
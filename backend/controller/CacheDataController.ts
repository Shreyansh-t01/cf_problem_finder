import mongoose from "mongoose"
import { cacheModel } from "../Services/mongoDB.js"
import { type CacheResponse } from "../typesAndInterfaces/type.js";
export const queryCache = async (userID:string):Promise<CacheResponse>=>{
    let query;
   try{
      query = await cacheModel.find({
        userId:userID
    });
   }
   catch(err){
      return{
        state:false,
        message:"DB query failed",
        data:[]

      }
   }
    

    if(query.length===0){
        return {
            state:false,
            message:"data not found in cache , system will try to call API end points to get data now ..",
            data:[]
        }
    }
   
    return {
        state:true,
        message:"got the data from the cached storage ",
        data:query
    }


}
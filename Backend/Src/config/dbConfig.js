import mongoose from "mongoose";


let dbConnection=async ()=>{
    try{
        let connection = await mongoose.connect(process.env.DB_URL);
        if(connection){
            console.log("DB is Connected");
        }
            
    }
    catch(err){
        console.error("connection details:",err.message);
        
    }
}

export default dbConnection;
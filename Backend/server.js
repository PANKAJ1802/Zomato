//start the server
import "dotenv/config";
import {app} from "./Src/app.js";
import dbConnection from "./Src/config/dbConfig.js";

app.listen(4300,()=>{
    console.log("Server will listen on 4300");
    dbConnection();
});
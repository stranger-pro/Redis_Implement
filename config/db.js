import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectDb = () => {
     mongoose.connect(process.env.MONGO_URI)
        .then(() => console.log("db connected succesfull"))
        .catch((e)=>{
            console.log("db connected not succesfull");
            console.log(e.message);
            process.exit(1);
        });
}

export default connectDb;
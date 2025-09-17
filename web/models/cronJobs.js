import mongoose, { mongo } from "mongoose";

const cronSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true
    },
    isActive:{
        type:Boolean,
        required:true
    },
    schedule: { 
        type: String, 
        required: true 
    },
    task: { 
        type: String, 
        required: true 
    },
})

const Cron = mongoose.model('Cron',cronSchema)
export default Cron
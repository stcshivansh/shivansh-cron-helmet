import mongoose from 'mongoose'
export default async function mongooseConnect (){
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/cron');
        console.log("mongo db connected")
    } catch (error) {
        console.log("error in connecting with mongo db",error)
        process.exit(1)
    }
}
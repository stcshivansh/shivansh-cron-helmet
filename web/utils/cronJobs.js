import cron from "node-cron";
import Cron from "../models/cronJobs.js"
import { getLastOrders } from "../controllers/orderController.js";
import { mailSender } from "./nodeMailer.js";

export const scheduleCron = cron.schedule("*/5 * * * * *", async() => {
    console.log("inside cron")
    try {
        console.log("Cron starting")
        const data =await getLastOrders()
        // console.log(data)
        if(!data?.success || data?.data==0){
            // await mailSender("kambojshivanshu2004@gmail.com","No orders in last 15 mins","There is no orders in last 15 mins in shopify please check the admin ui")
        }
    } catch (error) {
        console.log(error)
    }
});
scheduleCron.start()
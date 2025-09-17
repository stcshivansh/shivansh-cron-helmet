import nodemailer from 'nodemailer'
import path from "path";
import { fileURLToPath } from "url";
import dotenv from 'dotenv'
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });


const transporter = nodemailer.createTransport({
        
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
})


export const mailSender = async(email,title,body)=>{
    console.log("SMTP_USER is ",process.env.SMTP_USER)
    console.log("smtp is ",process.env.SMTP_PASS)

    
    try {
        let info = await transporter.sendMail({
                from: 'Shopify',
                to:email,
                subject: title,
                html: body,
            })
        console.log(info);
        return info;
    } catch (error) {
        console.log("Error while sending mail",error)
    }
}


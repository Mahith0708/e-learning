import sendMail from "./middlewares/sendMail.js";
import dotenv from "dotenv";
dotenv.config();

(async () => {
  try {
    await sendMail("recipient@gmail.com", "Test Email", { name: "Test", otp: 123456 });
    console.log("Email sent successfully!");
  } catch (err) {
    console.error("Email sending error:", err);
  }
})();

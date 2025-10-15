// import { createTransport } from "nodemailer";

// const sendMail = async (email, subject, data) => {
//   const transport = createTransport({
//     host: "smtp.gmail.com",
//     port: 465,
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS,
//     },
//   });

//   const html = `<!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>OTP Verification</title>
//     <style>
//         body {
//             font-family: Arial, sans-serif;
//             margin: 0;
//             padding: 0;
//             display: flex;
//             justify-content: center;
//             align-items: center;
//             height: 100vh;
//         }
//         .container {
//             background-color: #fff;
//             padding: 20px;
//             border-radius: 8px;
//             box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
//             text-align: center;
//         }
//         h1 {
//             color: red;
//         }
//         p {
//             margin-bottom: 20px;
//             color: #666;
//         }
//         .otp {
//             font-size: 36px;
//             color: #7b68ee; /* Purple text */
//             margin-bottom: 30px;
//         }
//     </style>
// </head>
// <body>
//     <div class="container">
//         <h1>OTP Verification</h1>
//         <p>Hello ${data.name} your (One-Time Password) for your account verification is.</p>
//         <p class="otp">${data.otp}</p> 
//     </div>
// </body>
// </html>
// `;

//   await transport.sendMail({
//     from: process.env.EMAIL_USER,
//     to: email,
//     subject,
//     html,
//   });
// };

// export default sendMail;

// export const sendForgotMail = async (subject, data) => {
//   const transport = createTransport({
//     host: "smtp.gmail.com",
//     port: 465,
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS,
//     },
//   });

//   const html = `<!DOCTYPE html>
// <html lang="en">
// <head>
//   <meta charset="UTF-8">
//   <meta name="viewport" content="width=device-width, initial-scale=1.0">
//   <title>Reset Your Password</title>
//   <style>
//     body {
//       font-family: Arial, sans-serif;
//       background-color: #f3f3f3;
//       margin: 0;
//       padding: 0;
//     }
//     .container {
//       background-color: #ffffff;
//       padding: 20px;
//       margin: 20px auto;
//       border-radius: 8px;
//       box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
//       max-width: 600px;
//     }
//     h1 {
//       color: #5a2d82;
//     }
//     p {
//       color: #666666;
//     }
//     .button {
//       display: inline-block;
//       padding: 15px 25px;
//       margin: 20px 0;
//       background-color: #5a2d82;
//       color: white;
//       text-decoration: none;
//       border-radius: 4px;
//       font-size: 16px;
//     }
//     .footer {
//       margin-top: 20px;
//       color: #999999;
//       text-align: center;
//     }
//     .footer a {
//       color: #5a2d82;
//       text-decoration: none;
//     }
//   </style>
// </head>
// <body>
//   <div class="container">
//     <h1>Reset Your Password</h1>
//     <p>Hello,</p>
//     <p>You have requested to reset your password. Please click the button below to reset your password.</p>
//     <a href="${process.env.frontendurl}/reset-password/${data.token}" class="button">Reset Password</a>
//     <p>If you did not request this, please ignore this email.</p>
//     <div class="footer">
//       <p>Thank you,<br>Your Website Team</p>
//       <p><a href="https://yourwebsite.com">yourwebsite.com</a></p>
//     </div>
//   </div>
// </body>
// </html>
// `;

//   await transport.sendMail({
//     from: process.env.EMAIL_USER,
//     to: data.email,
//     subject,
//     html,
//   });
// };



import { createTransport } from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

// Create a reusable transporter
const transporter = createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // true for port 465
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify transporter configuration
transporter.verify((err, success) => {
  if (err) {
    console.error("Email transporter error:", err);
  } else {
    console.log("Email transporter is ready");
  }
});

// -------------------- SEND OTP EMAIL --------------------
const sendMail = async (email, subject, data) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("Missing email credentials in environment variables!");
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>OTP Verification</title>
<style>
  body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
  .otp { font-size: 36px; color: #7b68ee; margin-top: 20px; }
</style>
</head>
<body>
  <h1>OTP Verification</h1>
  <p>Hello ${data.name}, your one-time password (OTP) is:</p>
  <p class="otp">${data.otp}</p>
</body>
</html>`;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject,
    html,
  });
};

// -------------------- SEND FORGOT PASSWORD EMAIL --------------------
export const sendForgotMail = async (subject, data) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("Missing email credentials in environment variables!");
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Reset Password</title>
<style>
  body { font-family: Arial, sans-serif; background: #f3f3f3; text-align: center; padding: 50px; }
  .button { display: inline-block; padding: 15px 25px; background: #5a2d82; color: white; text-decoration: none; border-radius: 4px; margin-top: 20px; }
</style>
</head>
<body>
  <h1>Reset Your Password</h1>
  <p>Hello,</p>
  <p>You requested a password reset. Click the button below:</p>
  <a href="${process.env.FRONTEND_URL}/reset-password/${data.token}" class="button">Reset Password</a>
  <p>If you did not request this, ignore this email.</p>
</body>
</html>`;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: data.email,
    subject,
    html,
  });
};

export default sendMail;

/*
import React from 'react';
const nodemailer = require("nodemailer");

function Newsletter() {

  const sendEmail = () => {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "CheerfulContact2@gmail.com",
        pass: "bjjo gzhi akuu wadv",
      },
    });

    const mailOptions = {
      from: 'CheerfulContact2@gmail.com',
      to: "manavsingh905@gmail.com",
      subject: 'Newsletter',
      text: 'This is the newsletter from me',
    };

    // Send the email
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error('Error sending email: ', error);
      } else {
        console.log('Email sent: ' + info.response);
      }
    });
  }

  return (
    <div>
      <p>About the company...</p>
      <button>Send Newsletter</button>
    </div>
  );
}

export default Newsletter;
*/

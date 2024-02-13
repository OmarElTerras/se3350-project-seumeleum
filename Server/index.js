const express = require('express')
const path = require('path')
const connectDB = require('./db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./User');
const crypto = require('crypto');
const cors = require('cors');
const fileUpload = require('express-fileupload');
const nodemailer = require("nodemailer")

const port = 3000
const router = express.Router();

const app = express()
app.use(cors());
app.use(express.json())
app.use(fileUpload())



const transporter = nodemailer.createTransport({
    service: 'gmail', 
    auth: {
      user: "CheerfulContact2@gmail.com",
      pass: "xouq mjbd zrgr crnw",
    },
    tls: {
      rejectUnauthorized: false
    }
  });

connectDB()

router.post('/register', async (req, res) => {
    try {
        const { email, password, username, newsletter } = req.body;
        let user = await User.findOne({ email });
    if (user) {
        return res.status(400).send('User already exists');
    }

const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password, salt);

const verificationToken = crypto.randomBytes(20).toString('hex');

//const verificationTokenExpires = Date.now() + 24*60*60*1000;
user = new User({
    username,
    email,
    password: hashedPassword,
    newsletter,
    verificationToken,
    verificationTokenExpires
});
await user.save();
//const verificationLink = `${verificationToken}`;

res.status(201).json({ message: 'User registered successfully.', verificationLink });
} catch (err) {
    console.error(err.message)
    res.status(500).json({ error: 'Server error' })
}
});

router.post('/login', async (req, res) => {
const { email, password } = req.body;

try {
let user = await User.findOne({ email });
if (!user) {
    return res.status(401).json({ msg: 'Invalid Credentials' });
}

const isMatch = await bcrypt.compare(password, user.password);
if (!isMatch) {
    return res.status(401).json({ msg: 'Invalid Credentials' });
}

if (user.isdeactivated) {
    return res.status(403).json({ msg: 'Account is deactivated. Please contact admin.' });
}

const payload = { user: { id: user.id } };
jwt.sign(
    payload,
    process.env.JWT_SECRET, 
    { expiresIn: '1h' },
    (err, token) => {
        if (err) throw err;
        res.json({ token, isEmailVerified: user.isEmailVerified, isAdmin: user.isAdmin });
    }
);
} catch (err) {
console.error(err.message);
res.status(500).send('Server error');
}
});

//app.use('/api/authorize', router);


router.post('/newsletter', async (req, res)=>{
    if (!req.files || Object.keys(req.files).length === 0) {
        return res.status(400).send('No files were uploaded.');
      }
    
      // The name 'pdf' comes from the name attribute in your input tag
      let uploadedFile = req.files.pdf;
      let subject = req.body.subject; // Get the subject from the form data
      let text = req.body.text;
      // Use the mv() method to place the file somewhere on your server
      const filePath = uploadedFile.name;
      uploadedFile.mv(filePath, function(err) {
        if (err) {
          return res.status(500).send(err);
        }
    

        let mailOptions = {
            from: 'CheerfulContact2@gmail.com',
            to: ['manavsingh905@gmail.com', 'msing344@uwo.ca'],
            subject: subject, // Use the subject from the form data
            text: text, // Use the text from the form data
            attachments: [
              { path: filePath }
            ],
          };
    
        transporter.sendMail(mailOptions, function(error, info){
          if (error) {
            console.log(error);
            res.status(500).send('Error sending email.');
          } else {
            console.log('Email sent: ' + info.response);
            res.send({ success: true, message: 'Email sent successfully.' })}
        });
      });
    });
    





app.listen(port, () => { 
    console.log(`Listening to Port ${port}`); 
});



const express = require('express')
const path = require('path')
const { connectDB, getDb } = require('./db')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./User');
const crypto = require('crypto');
const cors = require('cors');
const fileUpload = require('express-fileupload');
const nodemailer = require("nodemailer")

const port = process.env.PORT || 3000; // Fallback to 8080 if PORT isn't set
const router = express.Router();

const app = express()
app.use(cors());
app.use(express.json())
app.use(fileUpload())
app.use(express.static(path.join(__dirname, '../client/build')));
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/build/index.html'));
  });
const startServer = async () => {
    await connectDB();

    app.use('/api', router);

    app.listen(port, () => {
        console.log(`Listening to Port ${port}`);
    });
};

startServer();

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

db = connectDB()

router.post('/register', async (req, res) => {
    const db = getDb();
    const usersCollection = db.collection('users');

    try {
        const { email, password, username, newsletter } = req.body;

        const user = await usersCollection.findOne({ email });
        if (user) {
            return res.status(400).send('User already exists');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = {
            username,
            email,
            password: hashedPassword,
            newsletter,
            isEmailVerified: false,
            isAdmin: false,
            isdeactivated: true,
            isemployeee: false,
            isclient: false,
        };

        await usersCollection.insertOne(newUser);
        res.status(201).json({ message: 'User registered successfully.' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const db = getDb(); 
  const usersCollection = db.collection('users');

  try {
      let user = await usersCollection.findOne({ email });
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


      res.status(200).json({ msg: 'Login successful', user: { id: user._id, email: user.email, username: user.username } });

  } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: 'Server error' }); 
  }
});

app.use('/api', router);


router.post('/newsletter', async (req, res) => {
    const db = getDb();
    const usersCollection = db.collection('users');
  
    try {
      // Fetch all users who have subscribed to the newsletter
      const subscribers = await usersCollection.find({ newsletter: true }).toArray();
  
      // Extract emails from the subscribers
      const subscriberEmails = subscribers.map(subscriber => subscriber.email);
  
      if (!req.files || Object.keys(req.files).length === 0) {
        return res.status(400).send('No files were uploaded.');
      }
  
      let uploadedFile = req.files.pdf;
      let subject = req.body.subject; // Get the subject from the form data
      let text = req.body.text;
  
      // Use the mv() method to place the file somewhere on your server
      const filePath = uploadedFile.name;
      uploadedFile.mv(filePath, function (err) {
        if (err) {
          return res.status(500).send(err);
        }
  
        let mailOptions = {
          from: 'CheerfulContact2@gmail.com',
          Bcc: subscriberEmails, // Use the subscriber emails
          subject: subject, // Use the subject from the form data
          text: text, // Use the text from the form data
          attachments: [
            { path: filePath }
          ],
        };
  
        transporter.sendMail(mailOptions, function (error, info) {
          if (error) {
            console.log(error);
            res.status(500).send('Error sending email.');
          } else {
            console.log('Email sent: ' + info.response);
            res.send({ success: true, message: 'Email sent successfully.' });
          }
        }); 
      });
    } catch (error) {
      console.error('Error fetching subscribers:', error);
      res.status(500).send('Error processing your request.');
    }
  });
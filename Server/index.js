const express = require('express')
const path = require('path')
const connectDB = require('./db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./User');
const crypto = require('crypto');
const cors = require('cors');

const port = 3000
const router = express.Router();

const app = express()
app.use(cors());
app.use(express.json())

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

app.use('/api/authorize', router);

app.listen(port, () => { 
    console.log(`Listening to Port ${port}`); 
});

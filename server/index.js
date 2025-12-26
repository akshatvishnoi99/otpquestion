const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Serve static files from public directory
app.use(express.static(__dirname + '/public'));

// Configure your email credentials here
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'avinashmaurya430@gmail.com', // Replace with your email
        pass: 'xfjs vzwl nugr qwop'     // Replace with your app password
    }
});

function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

app.post('/send-otp', async (req, res) => {
    const { email } = req.body;
    const otp = generateOTP();

    const mailOptions = {
        from: 'your-email@gmail.com', // Replace with your email
        to: email,
        subject: 'Your OTP Code',
        text: `Your OTP is: ${otp}`
    };

    try {
        await transporter.sendMail(mailOptions);
        res.json({ success: true, message: 'OTP sent!', otp });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to send OTP', error });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

// ...existing script.js content will be moved here... // Obfuscated email spans
const e1 = document.getElementById('e1');
const e2 = document.getElementById('e2');
const e3 = document.getElementById('e3');
const otpSection = document.getElementById('otpSection');
const otpInput = document.getElementById('otpInput');
const verifyOtpBtn = document.getElementById('verifyOtpBtn');
const verifyStatus = document.getElementById('verifyStatus');
const status = document.getElementById('status');
const sendOtpBtn = document.getElementById('sendOtpBtn');

let sentOtp = null;

sendOtpBtn.addEventListener('click', async () => {
    // Reconstruct the email from obfuscated spans
    const email = (e1.textContent || '') + (e2.textContent || '') + (e3.textContent || '');
    status.textContent = 'Sending OTP...';
    status.style.color = '#39ff14';
    verifyStatus.textContent = '';
    otpInput.value = '';
    otpSection.style.display = 'none';
    try {
        const response = await fetch('http://localhost:3000/send-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        });
        const data = await response.json();
        if (data.success) {
            status.textContent = `OTP sent to ${email}!`;
            status.style.color = '#39ff14';
            sentOtp = data.otp; // Store OTP for verification (for demo only)
            otpSection.style.display = 'flex';
        } else {
            status.textContent = 'Failed to send OTP.';
            status.style.color = '#ff1744';
        }
    } catch (err) {
        status.textContent = 'Error sending OTP.';
        status.style.color = '#ff1744';
    }
});

verifyOtpBtn.addEventListener('click', () => {
    const enteredOtp = otpInput.value.trim();
    if (!enteredOtp) {
        verifyStatus.textContent = 'Please enter the OTP.';
        verifyStatus.style.color = '#ff1744';
        return;
    }
    if (enteredOtp === sentOtp) {
        verifyStatus.textContent = 'OTP verified successfully!';
        verifyStatus.style.color = '#39ff14';
    } else {
        verifyStatus.textContent = 'Invalid OTP. Please try again.';
        verifyStatus.style.color = '#ff1744';
    }
});

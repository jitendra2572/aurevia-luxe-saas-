import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

/**
 * Sends a 6-digit OTP for auth purposes.
 * @param {string} toEmail User email
 * @param {string} otp 6-digit code
 * @param {string} type 'signup' or 'reset'
 */
export const sendOTPEmail = async (toEmail, otp, type = 'signup') => {
    const isSignup = type === 'signup';
    const subject = isSignup ? 'Verify Your Seller Account | Aurevia Luxe Partner' : 'Secure Reset Protocol Initiated | Aurevia Luxe Partner';

    const mailOptions = {
        from: `"Aurevia Luxe Partners" <${process.env.EMAIL_USER}>`,
        to: toEmail,
        subject: subject,
        html: `
            <div style="background-color: #000; color: #fff; padding: 40px; font-family: 'Playfair Display', serif; border: 1px solid #D4AF37; max-width: 600px; margin: auto;">
                <div style="text-align: center; margin-bottom: 40px;">
                    <h1 style="color: #D4AF37; letter-spacing: 5px; text-transform: uppercase;">Aurevia Luxe</h1>
                    <p style="color: #888; letter-spacing: 2px; font-size: 10px; margin-top: 10px;">PARTNER NETWORK</p>
                    <div style="height: 1px; background: linear-gradient(to right, transparent, #D4AF37, transparent); width: 80%; margin: 20px auto;"></div>
                </div>
                
                <h2 style="font-weight: 300; text-align: center; margin-bottom: 30px; letter-spacing: 2px;">
                    ${isSignup ? 'ESTABLISH PARTNERSHIP' : 'AUTHENTICATION RECOVERY'}
                </h2>
                
                <p style="font-size: 14px; line-height: 1.8; color: #ccc; text-align: center; margin-bottom: 40px; letter-spacing: 1px; font-family: sans-serif;">
                    Greetings. To proceed with your ${isSignup ? 'seller account initiation' : 'security recovery'}, 
                    please utilize the following cryptographic key to verify your identity.
                </p>
                
                <div style="background-color: #111; border: 1px solid #D4AF37; padding: 20px; text-align: center; margin-bottom: 40px;">
                    <span style="font-size: 32px; letter-spacing: 15px; color: #D4AF37; font-weight: bold; font-family: 'Courier New', monospace;">${otp}</span>
                </div>
                
                <p style="font-size: 10px; color: #555; text-align: center; text-transform: uppercase; letter-spacing: 2px; font-family: sans-serif;">
                    This key expires in 10 minutes. If you did not initiate this protocol, please ignore this transmission.
                </p>
                
                <div style="margin-top: 60px; text-align: center; font-size: 10px; color: #444; letter-spacing: 3px; border-top: 1px solid #222; padding-top: 20px;">
                    PARTNER SERVICES | AUREVIA LUXE
                </div>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`OTP Email sent successfully to ${toEmail}`);
    } catch (error) {
        console.error('Error sending OTP email:', error);
        throw error;
    }
};

export const sendWelcomeEmail = async (toEmail, name) => {
    const mailOptions = {
        from: `"Aurevia Luxe Partners" <${process.env.EMAIL_USER}>`,
        to: toEmail,
        subject: 'Partnership Confirmed | Welcome to the Enclave',
        html: `
            <div style="background-color: #000; color: #fff; padding: 40px; font-family: 'Playfair Display', serif; border: 1px solid #D4AF37; max-width: 600px; margin: auto;">
                <div style="text-align: center; margin-bottom: 40px;">
                    <h1 style="color: #D4AF37; letter-spacing: 5px; text-transform: uppercase;">Aurevia Luxe</h1>
                    <p style="color: #888; letter-spacing: 2px; font-size: 10px; margin-top: 10px;">PARTNER NETWORK</p>
                    <div style="height: 1px; background: linear-gradient(to right, transparent, #D4AF37, transparent); width: 80%; margin: 20px auto;"></div>
                </div>
                
                <h2 style="font-weight: 300; text-align: center; margin-bottom: 30px; letter-spacing: 2px;">
                    WELCOME, ${name.toUpperCase()}
                </h2>
                
                <p style="font-size: 14px; line-height: 1.8; color: #ccc; text-align: center; margin-bottom: 40px; letter-spacing: 1px; font-family: sans-serif;">
                    Your partnership application has been received. You are now part of our exclusive partner enclave. 
                    Login to your dashboard to complete your shop profile and start showcasing your masterpieces.
                </p>
                
                <div style="text-align: center; margin-bottom: 40px;">
                    <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:5002'}/login" 
                       style="border: 1px solid #D4AF37; color: #D4AF37; padding: 15px 40px; text-decoration: none; display: inline-block; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; font-family: sans-serif;">
                        Access Partner Dashboard
                    </a>
                </div>
                
                <div style="margin-top: 60px; text-align: center; font-size: 10px; color: #444; letter-spacing: 3px; border-top: 1px solid #222; padding-top: 20px;">
                    WORLDWIDE PARTNER SERVICES | AUREVIA LUXE
                </div>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Welcome Email sent successfully to ${toEmail}`);
    } catch (error) {
        console.error('Error sending welcome email:', error);
    }
};

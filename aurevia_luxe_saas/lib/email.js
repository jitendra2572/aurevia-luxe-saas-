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
    const subject = isSignup ? 'Authenticate Your Private Membership | Aurevia Luxe' : 'Secure Reset Protocol Initiated | Aurevia Luxe';

    const mailOptions = {
        from: `"Aurevia Luxe" <${process.env.EMAIL_USER}>`,
        to: toEmail,
        subject: subject,
        html: `
            <div style="background-color: #000; color: #fff; padding: 40px; font-family: 'Playfair Display', serif; border: 1px solid #D4AF37; max-width: 600px; margin: auto;">
                <div style="text-align: center; margin-bottom: 40px;">
                    <h1 style="color: #D4AF37; letter-spacing: 5px; text-transform: uppercase;">Aurevia Luxe</h1>
                    <div style="height: 1px; background: linear-gradient(to right, transparent, #D4AF37, transparent); width: 80%; margin: 20px auto;"></div>
                </div>
                
                <h2 style="font-weight: 300; text-align: center; margin-bottom: 30px; letter-spacing: 2px;">
                    ${isSignup ? 'ESTABLISH PATRONAGE' : 'AUTHENTICATION RECOVERY'}
                </h2>
                
                <p style="font-size: 14px; line-height: 1.8; color: #ccc; text-align: center; margin-bottom: 40px; letter-spacing: 1px;">
                    Greetings from the inner circle. To proceed with your ${isSignup ? 'membership initiation' : 'security recovery'}, 
                    please utilize the following cryptographic key to verify your identity.
                </p>
                
                <div style="background-color: #111; border: 1px solid #D4AF37; padding: 20px; text-align: center; margin-bottom: 40px;">
                    <span style="font-size: 32px; letter-spacing: 15px; color: #D4AF37; font-weight: bold;">${otp}</span>
                </div>
                
                <p style="font-size: 10px; color: #555; text-align: center; text-transform: uppercase; letter-spacing: 2px;">
                    This key expires in 10 minutes. If you did not initiate this protocol, please ignore this transmission.
                </p>
                
                <div style="margin-top: 60px; text-align: center; font-size: 10px; color: #444; letter-spacing: 3px; border-top: 1px solid #222; pt-20">
                    WORLDWIDE CONCIERGE | AUREVIA LUXE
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
        from: `"Aurevia Luxe" <${process.env.EMAIL_USER}>`,
        to: toEmail,
        subject: 'Membership Confirmed | Welcome to the Enclave',
        html: `
            <div style="background-color: #000; color: #fff; padding: 40px; font-family: 'Playfair Display', serif; border: 1px solid #D4AF37; max-width: 600px; margin: auto;">
                <div style="text-align: center; margin-bottom: 40px;">
                    <h1 style="color: #D4AF37; letter-spacing: 5px; text-transform: uppercase;">Aurevia Luxe</h1>
                    <div style="height: 1px; background: linear-gradient(to right, transparent, #D4AF37, transparent); width: 80%; margin: 20px auto;"></div>
                </div>
                
                <h2 style="font-weight: 300; text-align: center; margin-bottom: 30px; letter-spacing: 2px;">
                    WELCOME, ${name.toUpperCase()}
                </h2>
                
                <p style="font-size: 14px; line-height: 1.8; color: #ccc; text-align: center; margin-bottom: 40px; letter-spacing: 1px;">
                    Your membership has been verified and registered. You are now part of an exclusive enclave dedicated to 
                    the finest jewelry and luxury masterpieces. Your private collection awaits.
                </p>
                
                <div style="text-align: center; margin-bottom: 40px;">
                    <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://aurevia.luxe'}/login" 
                       style="border: 1px solid #D4AF37; color: #D4AF37; padding: 15px 40px; text-decoration: none; display: inline-block; font-size: 12px; letter-spacing: 3px; text-transform: uppercase;">
                        Enter My Enclave
                    </a>
                </div>
                
                <div style="margin-top: 60px; text-align: center; font-size: 10px; color: #444; letter-spacing: 3px; border-top: 1px solid #222; pt-20">
                    EST. 2026 | AUREVIA LUXE PRIVATE GUEST SERVICES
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

export const sendOrderConfirmationEmail = async (toEmail, name, order_number, total, items) => {
    const mailOptions = {
        from: `"Aurevia Luxe" <${process.env.EMAIL_USER}>`,
        to: toEmail,
        subject: `Acquisition Confirmed | ${order_number}`,
        html: `
            <div style="background-color: #000; color: #fff; padding: 40px; font-family: 'Playfair Display', serif; border: 1px solid #D4AF37; max-width: 600px; margin: auto;">
                <div style="text-align: center; margin-bottom: 40px;">
                    <h1 style="color: #D4AF37; letter-spacing: 5px; text-transform: uppercase;">Aurevia Luxe</h1>
                    <div style="height: 1px; background: linear-gradient(to right, transparent, #D4AF37, transparent); width: 80%; margin: 20px auto;"></div>
                </div>
                
                <h2 style="font-weight: 300; text-align: center; margin-bottom: 30px; letter-spacing: 2px; color: #D4AF37;">
                    ACQUISITION CONFIRMED
                </h2>
                
                <p style="font-size: 14px; line-height: 1.8; color: #ccc; text-align: center; margin-bottom: 40px; letter-spacing: 1px;">
                    Esteemed ${name.toUpperCase()}, your choice of excellence has been registered. 
                    Order <span style="color: #D4AF37; font-weight: bold;">#${order_number}</span> is being prepared for its journey to your private enclave.
                </p>
                
                <div style="background-color: #111; border: 1px solid #D4AF37; padding: 30px; margin-bottom: 40px;">
                    <h3 style="font-size: 10px; color: #D4AF37; border-bottom: 1px solid #222; padding-bottom: 10px; margin-bottom: 20px;">ACQUISITION DETAILS</h3>
                    <table style="width: 100%; border-collapse: collapse;">
                        ${items.map(item => `
                            <tr>
                                <td style="padding: 10px 0; color: #fff; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">${item.name} x${item.quantity}</td>
                                <td style="padding: 10px 0; color: #D4AF37; font-size: 12px; text-align: right;">$${Number(item.price * item.quantity).toLocaleString()}</td>
                            </tr>
                        `).join('')}
                        <tr style="border-top: 1px solid #222;">
                            <td style="padding: 20px 0; font-weight: bold; color: #D4AF37; font-size: 14px; text-transform: uppercase;">TOTAL VALUATION</td>
                            <td style="padding: 20px 0; font-weight: bold; color: #D4AF37; font-size: 18px; text-align: right;">$${Number(total).toLocaleString()}</td>
                        </tr>
                    </table>
                </div>
                
                <div style="text-align: center; margin-bottom: 40px;">
                    <p style="font-size: 10px; color: #444; text-transform: uppercase; margin-bottom: 20px;">TRACK YOUR LEGACY</p>
                    <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/track?order=${order_number}" 
                       style="background-color: #D4AF37; color: #000; padding: 15px 40px; text-decoration: none; display: inline-block; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; font-weight: bold;">
                        Real-time Logistics
                    </a>
                </div>
                
                <div style="margin-top: 60px; text-align: center; font-size: 10px; color: #444; letter-spacing: 3px; border-top: 1px solid #222; padding-top: 20px;">
                    CONCIERGE SERVICES | AUREVIA LUXE PRIVATE ENCLAVE
                </div>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Order Confirmation Email sent successfully to ${toEmail}`);
    } catch (error) {
        console.error('Error sending order email:', error);
    }
};

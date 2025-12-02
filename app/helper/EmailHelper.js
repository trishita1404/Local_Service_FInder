
//   EmailHelper  - Utility for sending emails (OTP, notifications)  Implements: Requirement #4 (Email Verification)
 

const nodemailer = require("nodemailer");
const config = require("../config/config"); // Central config file

class EmailHelper {
  constructor() {
    //  Create reusable transporter object
    this.transporter = nodemailer.createTransport({
      host: config.EMAIL_HOST,
      port: config.EMAIL_PORT,
      secure: false, // Use TLS for port 587
      auth: {
        user: config.EMAIL_USER,
        pass: config.EMAIL_PASS,
      },
    });
  }

  /**
   * Generate a random 6-digit OTP
   */
  static generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  /**
   * Send an OTP email to a user
   * @param {string} to - Recipient's email address
   * @param {string} otp - The 6-digit OTP code
   */
  async sendOtp(to, otp) {
    const mailOptions = {
      from: config.EMAIL_FROM,
      to,
      subject: "Your OTP Code - Local Service Finder",
      html: `
        <div style="font-family: Arial; background: #f7f7f7; padding: 20px;">
          <h2 style="color: #333;">Email Verification</h2>
          <p>Dear user,</p>
          <p>Your One-Time Password (OTP) for verifying your account is:</p>
          <h1 style="letter-spacing: 5px; color: #007bff;">${otp}</h1>
          <p>This code is valid for <b>10 minutes</b>. Please do not share it with anyone.</p>
          <br>
          <p>Best Regards,</p>
          <p><b>Local Service Finder Team</b></p>
        </div>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log(` OTP email sent successfully to ${to}`);
      return true;
    } catch (error) {
      console.error(" Failed to send OTP email:", error.message);
      return false;
    }
  }



/**
 * Send Booking Confirmation Email
 * @param {string} to - User email
 * @param {object} booking - Booking details
 */
async sendBookingConfirmation(to, booking) {
  const mailOptions = {
    from: config.EMAIL_FROM,
    to,
    subject: "Booking Confirmed - Local Service Finder",
    html: `
      <div style="font-family: Arial; background: #f4f6f8; padding: 20px;">
        <div style="max-width: 600px; margin: auto; background: #fff; padding: 25px; border-radius: 8px;">
          
          <h2 style="color: #007bff; text-align:center;">🎉 Booking Confirmed!</h2>
          
          <p>Hello <b>${booking.customerName}</b>,</p>
          <p>Your booking has been successfully confirmed. Here are the details:</p>

          <table style="width:100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #ddd;"><b>Booking ID</b></td>
              <td style="padding: 8px; border-bottom: 1px solid #ddd;">${booking._id}</td>
            </tr>

            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #ddd;"><b>Service</b></td>
              <td style="padding: 8px; border-bottom: 1px solid #ddd;">
                ${booking.selectedServices?.[0] || "Service"}
              </td>
            </tr>

            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #ddd;"><b>Date & Time</b></td>
              <td style="padding: 8px; border-bottom: 1px solid #ddd;">
                ${booking.scheduledDate} @ ${booking.scheduledTime}
              </td>
            </tr>

            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #ddd;"><b>Payment Method</b></td>
              <td style="padding: 8px; border-bottom: 1px solid #ddd;">
                ${booking.paymentMethod.toUpperCase()}
              </td>
            </tr>

            <tr>
              <td style="padding: 8px;"><b>Total Amount</b></td>
              <td style="padding: 8px;">₹${booking.totalAmount}</td>
            </tr>
          </table>

          <br>
          <p style="font-size: 15px;">Our technician will contact you soon. Thank you for choosing <b>Local Service Finder</b>.</p>

          <p style="margin-top:20px;">Regards,<br>
          <b>Local Service Finder Team</b></p>
        </div>
      </div>
    `
  };

  try {
    await this.transporter.sendMail(mailOptions);
    console.log(`Booking confirmation email sent to ${to}`);
    return true;
  } catch (error) {
    console.error("Failed to send booking email:", error.message);
    return false;
  }
}




}

module.exports = EmailHelper;

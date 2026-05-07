import * as functions from "firebase-functions/v2";
import * as nodemailer from "nodemailer";

// Configure your email transport — example using Gmail SMTP
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "matimusithole969@gmail.com",
    pass: "swruvacvjnzjormo", // Use app password, not your main password
  },
});

export const sendAppointmentEmail = functions.https.onCall(async (req) => {
  const { toEmail, subject, message, appointmentId } = req.data;

  if (!toEmail || !subject || !message) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Missing email parameters"
    );
  }

  const mailOptions = {
    from: '"Your Service" <your.email@gmail.com>', // sender address
    to: toEmail,
    subject: subject,
    html: message,
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true, message: "Email sent" };
  } catch (error) {
    console.error("Error sending email:", error);
    throw new functions.https.HttpsError(
      "internal",
      "Failed to send email"
    );
  }
});

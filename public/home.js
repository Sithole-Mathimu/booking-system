const functions = require('firebase-functions');
const admin = require('firebase-admin');
const nodemailer = require('nodemailer');
admin.initializeApp();

// Configure email transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: functions.config().gmail.email,
        pass: functions.config().gmail.password
    }
});

exports.sendAppointmentEmail = functions.https.onCall(async (data, context) => {
    // Authentication check
    if (!context.auth) {
        throw new functions.https.HttpsError(
            'unauthenticated', 
            'Only authenticated users can send emails'
        );
    }

    try {
        // Email options
        const mailOptions = {
            from: `"Healing Path Counseling" <${functions.config().gmail.email}>`,
            to: data.toEmail,
            subject: data.subject,
            html: data.message,
            attachments: [{
                filename: 'logo.png',
                path: __dirname + '/logo.png',
                cid: 'logo'
            }]
        };

        // Send email
        await transporter.sendMail(mailOptions);
        
        // Update appointment in Firestore
        await admin.firestore()
            .collection('appointments')
            .doc(data.appointmentId)
            .update({
                notificationSent: true,
                notificationTime: admin.firestore.FieldValue.serverTimestamp()
            });
        
        return { success: true };
    } catch (error) {
        console.error('Error sending email:', error);
        throw new functions.https.HttpsError('internal', 'Failed to send email notification');
    }
});
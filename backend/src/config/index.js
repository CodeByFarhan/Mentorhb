require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 5000,
  DB_URL: process.env.DB_URL,
  PREFIX: process.env.PREFIX || "/v1",
  //JWT Configuration used for authentication & authorization
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET || "random-secret",
    accessExpirationMinutes: process.env.JWT_ACCESS_EXPIRATION_MINUTES || 30,
    verificationSecret: process.env.JWT_VERIFICATION_SECRET || "random-secret",
    verificationExpirationMinutes:
      process.env.JWT_VERIFICATION_EXPIRATION_MINUTES || 5,
  },
  //Used to upload mentor/student profile pictures, course thumbnails,
  cloudinary: {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  },

  //Email/SMTP Configuration for sending emails like verification, password reset, booking confirmations
  email: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    auth: {
      user: process.env.SMTP_USERNAME,
      pass: process.env.SMTP_PASSWORD,
    },
    from: process.env.EMAIL_FROM,
  },
  razorpay: {
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  },
  zoom: {
    accountId: process.env.ZOOM_ACCOUNT_ID,
    clientId: process.env.ZOOM_CLIENT_ID,
    clientSecret: process.env.ZOOM_CLIENT_SECRET,
  },
};

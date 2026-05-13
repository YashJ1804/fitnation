module.exports = {
  client_id: process.env.GOOGLE_CLIENT_ID,
client_secret: process.env.GOOGLE_CLIENT_SECRET,
  redirect_uri: "http://localhost:5173/auth/callback",
  scopes: [
    "https://www.googleapis.com/auth/fitness.activity.read",
    "https://www.googleapis.com/auth/fitness.body.read",
    "https://www.googleapis.com/auth/fitness.location.read",   // REQUIRED for distance
    "https://www.googleapis.com/auth/fitness.heart_rate.read"
  ]
};  
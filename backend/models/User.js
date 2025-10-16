import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },        // later used when adding auth
  interests: [{ type: String }],     // e.g. ["AI", "Web Development"]
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;

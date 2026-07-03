import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  role: {
    type: String,
    enum: ["doctor", "patient"],
  },
});

export default mongoose.model("User", userSchema);
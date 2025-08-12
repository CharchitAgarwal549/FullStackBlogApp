import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import validator from "validator";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please enter the name!"],
    minLength: [3, "Name must contain at least 3 letters"],
    maxLength: [30, "Name is too long!"],
  },
  email: {
    type: String,
    required: [true, "Please enter the email!"],
    validate: [validator.isEmail, "Enter a correct email!"],
  },
  password: {
    type: String,
    required: [true, "Please enter your password"],
    minLength: [2, "Password is too short!"],
    maxLength: [30, "Password is too long!"],
  },
});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) 
    return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.methods.getJWTToken = function () {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRES,
  });
};


const User = mongoose.model("User", userSchema);
export default User;

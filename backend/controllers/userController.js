import User from "../models/userSchema.js";

// Register route
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const user = await User.create({ name, email, password });

    const token = user.getJWTToken();

    res
      .status(201)
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "Strict",
        expires: new Date(
          Date.now() + process.env.COOKIE_EXPIRES * 24 * 60 * 60 * 1000
        ),
      })
      .json({
        success: true,
        message: "User registered successfully",
        user,
        token,
      });
  } catch (err) {
    next(err);
  }
};

//Login route
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({
        success: false,
        message: "Credentials are wrong",
      });
    const existingUser = await User.findOne({ email });
    if (!existingUser)
      return res.status(400).json({
        success: false,
        message: "Credentials are wrong",
      });
    const passwordCheck = await existingUser.comparePassword(password);
    if (!passwordCheck)
      return res.status(400).json({
        success: false,
        message: "Credentials are wrong",
      });
    const token = existingUser.getJWTToken();
    res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "Strict",
        expires: new Date(
          Date.now() + process.env.COOKIE_EXPIRES * 24 * 60 * 60 * 1000
        ),
      })
      .json({
        success: true,
        message: "User logged in successfully",
        existingUser,
        token,
      });
  } catch (err) {
    next(err);
  }
};

// Logout route
export const logout = (req, res, next) => {
  res
    .status(200)
    .cookie("token", "", {
      httpOnly: true,
      expires: new Date(0),
    })
    .json({
      success: true,
      message: "Logged out successfully",
    });
};

export const getUser = (req, res, next) => {
  try {
    const user = req.user;
    if (!user)
      return res.status(401).json({
        success: false,
        message: "User not loggedIn",
      });
    res.status(200).json({
      success: true,
      user,
    });
  } catch (err) {
    next(err);
  }
};

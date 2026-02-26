const {
  userFetchOneSrv,
  userCreateSrv,
  usersFetchSrv,
  userProfileSrv,
} = require("../services/user.service");
 require('dotenv').config();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

/// 🔐 generate token
const generateToken = (id) => {
  return jwt.sign({id}, process.env.PrivateKey, { expiresIn: "1h" });
};

/// 📝 REGISTER
module.exports.registerUser = async (req, res, next) => {
  try {
    const { name, email, phone, password, qualification } = req.body;

    const exist = await userFetchOneSrv(email);
    if (exist) {
      throw new Error("This Email is already associated with another User");
    }

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    const db_res = await userCreateSrv({
      name,
      email,
      phone,
      qualification,
      password: hashPassword,
    });

    res.status(201).json({
      message: "User created successfully",
      success: true,
      created_user: {
        _id: db_res._id,
        name: db_res.name,
        email: db_res.email,
        phone: db_res.phone,
        qualification: db_res.qualification,
        token: generateToken(db_res._id),
      },
    });
  } catch (err) {
    next(err);
  }
};

// LOGIN
module.exports.loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const db_user = await userFetchOneSrv(email);

    if (!db_user) {
      throw new Error("Invalid credentials!");
    }

    const match = await bcrypt.compare(password, db_user.password);

    if (!match) {
      throw new Error("Invalid credentials!");
    }

    res.status(200).json({
      message: "Login successful",
      success: true,
      token: generateToken(db_user._id),
      user: {
        _id: db_user._id,
        name: db_user.name,
        email: db_user.email,
        phone: db_user.phone,
        qualification: db_user.qualification,
      },
    });
  } catch (err) {
    next(err);
  }
};

/// 📚 FETCH ALL USERS
module.exports.fetchUsers = async (req, res, next) => {
  try {
    const userlist = await usersFetchSrv();

    res.status(200).json({
      message: "Users Found",
      success: true,
      users: userlist,
    });
  } catch (err) {
    next(err);
  }
};

const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken')
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient({}); 


const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;


    const user = await prisma.user.findUnique({ where: { email: email } });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }


    const isPassword = await bcrypt.compare(password, user.password);

    if (!isPassword) {
      return res.status(401).json({
        message: "Invalid email or Password",
        success: false,
      });
    }


    const jwtToken = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role, 
      },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );


    return res.status(200).json({
      success: true,
      message: "Login Successful",
      jwtToken,
      user: {             
        userId: user.id,
        name: user.name,
        email: user.email,
        role: user.role,  
      },
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



module.exports= loginUser
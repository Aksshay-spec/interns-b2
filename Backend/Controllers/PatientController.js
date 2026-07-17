const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken')
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient({}); 

const registerPatient = async(req,res) =>{

 try { 
     const {name,email,password,age,gender} = req.body;


    const exist = await prisma.user.findUnique({where:{email:email}});

    if(exist){
        return res.status(400).json({message:"Email is already exist", success:"fail"})
    }
      

    const hashedPassword = await bcrypt.hash(password,10);

    const user = await prisma.user.create(
      {  data :{
            name,
            email,
           password: hashedPassword,
            role:"PATIENT"
        }}
    );



    const patient = await prisma.patient.create(
      { data: {
            userId:user.id,
            age,
            gender
        }}
    );

  
    res.status(201)
    .json({
             success:true,
              user: {
        userId: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    },
    patient
    })
} catch (err) {
  console.error(err);

  res.status(500).json({
    success: false,
    message: err.message,
  });
}
}

module.exports=registerPatient
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const seedSuperAdmin = async () => {
  try {

    const adminExists = await prisma.user.findFirst({
      where: { role: "SUPERADMIN" },
    });

    if (adminExists) {
      console.log("⚡ SuperAdmin already exists in the database. Skipping seed.");
      return;
    }

    
    const hashedPassword = await bcrypt.hash("admin@123", 10);

    // 3. User aur SuperAdmin dono tables mein ek sath entry (Prisma Nested Write)
    const newAdmin = await prisma.user.create({
      data: {
        name: "Umid Infotech",
        email: "Umidinfotech@gmail.com",
        password: hashedPassword,
        role: "SUPERADMIN",
        
        // Yeh line automatically SuperAdmin table mein id link karke entry bana degi
        superAdmin: {
          create: {} 
        }
      },
    });

    console.log("🚀 BOOM! SuperAdmin seeded successfully!");
    console.log(`📧 Email: ${newAdmin.email} | 🔑 Password: admin@123`);
    
  } catch (error) {
    console.error("❌ SuperAdmin seed karne mein error aaya:", error.message);
  }
};

module.exports = seedSuperAdmin;
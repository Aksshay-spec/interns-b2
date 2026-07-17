require("dotenv").config();
const seedSuperAdmin = require('./seedAdmin')


const app = require("./app");


const PORT = process.env.PORT || 5001;

app.listen(PORT, async () => {
    console.log(`Server is running on port ${PORT}`);

    // Server start hote hi Admin seed function ko call kar dein
    await seedSuperAdmin();
});


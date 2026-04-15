const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('./models/User');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/student-erp');
    console.log('MongoDB connection successful');

    await User.deleteMany(); // Clear existing users

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const usersToInsert = [
      {
        name: 'Admin User',
        email: 'admin@erp.com',
        password: hashedPassword,
        role: 'Admin'
      },
      {
        name: 'Teacher One',
        email: 'teacher@erp.com',
        password: hashedPassword,
        role: 'Teacher'
      },
      {
        name: 'Student One',
        email: 'student@erp.com',
        password: hashedPassword,
        role: 'Student',
        rollNumber: '101',
        className: 'Class 10A'
      }
    ];

    await User.insertMany(usersToInsert);
    console.log('Dummy Data seeded successfully');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();

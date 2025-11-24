
const User = require('../model/User');
const bcrypt = require('bcryptjs');

module.exports = async function createAdminIfNotExists() {
  try {
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@servpro.com';
    const ADMIN_PWD = process.env.ADMIN_PASSWORD || 'Admin@123';

    const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() }).exec();
    if (existing) {
      console.log('Admin user already exists:', ADMIN_EMAIL);
      return;
    }

    const hashed = await bcrypt.hash(ADMIN_PWD, 10);
    const admin = new User({
      name: 'Admin',
      email: ADMIN_EMAIL.toLowerCase(),
      password: hashed,
      role: 'admin',
      isVerified: true
    });

    await admin.save();
    console.log('Created admin user:', ADMIN_EMAIL);
  } catch (err) {
    console.error('Error creating admin:', err);
  }
};

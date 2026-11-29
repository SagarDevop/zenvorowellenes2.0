const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const { connectDB } = require('../config/db');
const User = require('../models/User');

const createAdmin = async () => {
  try {
    await connectDB();
    const email = (process.argv[2] || process.env.ADMIN_INITIAL_EMAIL || 'admin@zenvoro.com').trim().toLowerCase();
    const password = process.argv[3] || process.env.ADMIN_INITIAL_PASSWORD || 'Admin@Zenvoro2026!';
    const name = process.argv[4] || 'Zenvoro Administrator';

    let user = await User.findOne({ email });
    if (user) {
      user.role = 'superadmin';
      user.isActive = true;
      user.password = password;
      await user.save();
      console.log(`[Admin] User '${email}' promoted to superadmin with updated password.`);
    } else {
      user = await User.create({
        name,
        email,
        password,
        role: 'superadmin',
        isActive: true
      });
      console.log(`[Admin] Superadmin user '${email}' created successfully.`);
    }
    process.exit(0);
  } catch (err) {
    console.error('[Admin] Error creating admin:', err.message);
    process.exit(1);
  }
};

createAdmin();

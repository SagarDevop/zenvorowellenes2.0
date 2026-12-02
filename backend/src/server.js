// ZENVORO Wellness Server (Brevo & Google OAuth Active)
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
require('dotenv').config();

const app = require('./app');
const { connectDB } = require('./config/db');
const User = require('./models/User');
const { startKeepAlive } = require('./utils/keepAlive');

const PORT = process.env.PORT || 5000;

const ensureInitialAdmin = async () => {
  try {
    const adminExists = await User.findOne({ role: { $in: ['superadmin', 'admin'] } });
    if (!adminExists) {
      const email = (process.env.ADMIN_INITIAL_EMAIL || 'admin@zenvoro.com').trim().toLowerCase();
      const password = process.env.ADMIN_INITIAL_PASSWORD || 'Admin@Zenvoro2026!';
      const name = 'Zenvoro Maison Administrator';

      let user = await User.findOne({ email });
      if (user) {
        user.role = 'superadmin';
        user.isActive = true;
        user.password = password;
        await user.save();
      } else {
        user = await User.create({
          name,
          email,
          password,
          role: 'superadmin',
          isActive: true
        });
      }
      console.log(`[Bootstrap] Initial superadmin '${email}' created successfully.`);
    }
  } catch (err) {
    console.warn('[Bootstrap] Admin creation notice:', err.message);
  }
};

connectDB().then(() => {
  ensureInitialAdmin();
});

let stopKeepAlive = () => {};

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`[Zenvoro API] Server listening on http://localhost:${PORT}`);
  console.log(`[Zenvoro API] Health: http://localhost:${PORT}/api/v1/health`);
  console.log(`[Zenvoro API] Ping: http://localhost:${PORT}/api/v1/ping`);
  console.log(`[Zenvoro API] Products: http://localhost:${PORT}/api/v1/products`);
  stopKeepAlive = startKeepAlive();
});

process.on('unhandledRejection', (err) => {
  console.error(`[Unhandled Rejection]: ${err.message}`);
  stopKeepAlive();
  server.close(() => process.exit(1));
});

process.on('SIGTERM', () => {
  stopKeepAlive();
  server.close(() => process.exit(0));
});

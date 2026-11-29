const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const mongoose = require('mongoose');
const { connectDB } = require('../config/db');
const Product = require('../models/Product');
const Category = require('../models/Category');
const Coupon = require('../models/Coupon');
const User = require('../models/User');
const Policy = require('../models/Policy');
const StoreSettings = require('../models/StoreSettings');
const AboutContent = require('../models/AboutContent');
const policyService = require('../services/policyService');
const { seedProducts, seedCategories, seedCoupons } = require('../data/seedData');

const runSeed = async () => {
  try {
    console.log('[Seed] Connecting to MongoDB Atlas...');
    await connectDB();

    console.log('[Seed] Seeding Categories...');
    for (const cat of seedCategories) {
      await Category.findOneAndUpdate({ id: cat.id }, cat, { upsert: true, new: true });
    }
    console.log(`[Seed] ${seedCategories.length} Categories verified.`);

    console.log('[Seed] Seeding Products...');
    for (const prod of seedProducts) {
      await Product.findOneAndUpdate({ id: prod.id }, prod, { upsert: true, new: true });
    }
    console.log(`[Seed] ${seedProducts.length} Products verified.`);

    console.log('[Seed] Seeding Coupons...');
    for (const coup of seedCoupons) {
      await Coupon.findOneAndUpdate({ code: coup.code }, coup, { upsert: true, new: true });
    }
    console.log(`[Seed] ${seedCoupons.length} Coupons verified.`);

    console.log('[Seed] Ensuring Administrator & Customer Accounts...');
    const adminEmail = (process.env.ADMIN_INITIAL_EMAIL || 'admin@zenvoro.com').trim().toLowerCase();
    const adminPassword = process.env.ADMIN_INITIAL_PASSWORD || 'Admin@Zenvoro2026!';

    let admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      await User.create({
        name: 'ZENVORO Maison Administrator',
        email: adminEmail,
        password: adminPassword,
        role: 'superadmin',
        isActive: true
      });
      console.log(`[Seed] Admin user '${adminEmail}' created.`);
    } else {
      admin.role = 'superadmin';
      admin.isActive = true;
      admin.password = adminPassword;
      await admin.save();
      console.log(`[Seed] Admin user '${adminEmail}' updated.`);
    }

    // Default patron user
    const testEmail = 'customer@zenvoro.com';
    let customer = await User.findOne({ email: testEmail });
    if (!customer) {
      await User.create({
        name: 'Vikramaditya Rathore',
        email: testEmail,
        password: 'Password@Zenvoro123',
        phone: '9876543210',
        role: 'customer',
        isActive: true,
        addresses: [
          {
            name: 'Vikramaditya Rathore',
            phone: '9876543210',
            pincode: '400001',
            street: 'Flat 402, Royal Residency, Marine Lines',
            city: 'Mumbai',
            state: 'Maharashtra',
            type: 'HOME',
            isDefault: true
          }
        ]
      });
      console.log(`[Seed] Default customer '${testEmail}' created.`);
    }

    console.log('[Seed] Initializing Legal Policies (Terms, Privacy, Refund)...');
    try {
      await policyService.ensureDefaultPolicies();
      console.log('[Seed] Default legal policies initialized.');
    } catch (e) {
      console.warn('[Seed] Legal policies initialization notice:', e.message);
    }

    console.log('[Seed] Ensuring Store Settings...');
    let settings = await StoreSettings.findOne();
    if (!settings) {
      await StoreSettings.create({
        storeName: 'ZENVORO Wellness',
        tagline: 'Luxury Ayurvedic Wellness Maison',
        supportEmail: 'support@zenvoro.com',
        supportPhone: '+91 90566 06053',
        currency: 'INR',
        currencySymbol: '₹',
        freeShippingThreshold: 499,
        standardDeliveryFee: 49,
        defaultLowStockThreshold: 10,
        businessAddress: {
          street: 'ZENVORO Wellness Maison, Connaught Place',
          city: 'New Delhi',
          state: 'Delhi',
          pincode: '110001',
          country: 'India'
        }
      });
      console.log('[Seed] Default store settings created.');
    }

    console.log('[Seed] Ensuring About Content CMS...');
    let about = await AboutContent.findOne();
    if (!about) {
      await AboutContent.create({
        hero: {
          badge: 'OUR ESSENCE',
          title: 'Crafted for Peak Vitality & Pure Balance',
          subtitle: 'Ancient Himalayan Ayurvedic Wisdom Infused in Modern Functional Nutrition.'
        },
        pillars: [
          {
            step: 1,
            title: 'Pure Himalayan Sourcing',
            description: 'Harvested from 16,000+ ft Himalayan altitudes, purified through traditional Shodhana processes.',
            icon: 'Mountain',
            isEnabled: true
          },
          {
            step: 2,
            title: 'Accelerated Bio-Absorption',
            description: 'Infused with BioPerine® (Piperine) and Vitamin B6 for up to 2000% higher adaptogenic nutrient uptake.',
            icon: 'Zap',
            isEnabled: true
          },
          {
            step: 3,
            title: '100% Vegetarian & Gelatin-Free',
            description: 'Pectin-based chewables formulated with natural fruit extracts and zero synthetic fillers or harsh chemicals.',
            icon: 'Leaf',
            isEnabled: true
          }
        ]
      });
      console.log('[Seed] Default About CMS content created.');
    }

    console.log('[Seed] Database seeding completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('[Seed] Error during database seeding:', err);
    process.exit(1);
  }
};

runSeed();

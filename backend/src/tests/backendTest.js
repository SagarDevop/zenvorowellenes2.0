const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const mongoose = require('mongoose');
const { connectDB } = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Coupon = require('../models/Coupon');

const runTests = async () => {
  console.log('--- STARTING JANVIRO WELLNESS BACKEND INTEGRATION TESTS ---');
  let passed = 0;
  let failed = 0;

  const assert = (condition, desc) => {
    if (condition) {
      console.log(`[PASS] ${desc}`);
      passed++;
    } else {
      console.error(`[FAIL] ${desc}`);
      failed++;
    }
  };

  try {
    await connectDB();

    // 1. Database Connection & Collections
    const productCount = await Product.countDocuments();
    assert(productCount >= 3, `Products collection seeded (found ${productCount} products)`);

    const couponCount = await Coupon.countDocuments();
    assert(couponCount >= 3, `Coupons collection seeded (found ${couponCount} coupons)`);

    // 2. Authentication Test
    const testEmail = `test_customer_${Date.now()}@zenvoro.com`;
    const testPassword = 'Password123!';
    const user = await User.create({
      name: 'Rohan Sharma',
      email: testEmail,
      password: testPassword,
      phone: '9876543210',
      role: 'customer'
    });

    assert(user._id != null, 'Customer account registration works');

    // Password comparison
    const passwordMatch = await user.comparePassword(testPassword);
    assert(passwordMatch === true, 'Password hashing and bcrypt comparison work');

    const wrongPasswordMatch = await user.comparePassword('WrongPassword');
    assert(wrongPasswordMatch === false, 'Invalid password is successfully rejected');

    // Safe object serialization
    const safeObj = user.toSafeObject();
    assert(safeObj.password === undefined, 'Password hash is excluded from safe user serialization');

    // 3. Coupon Validation
    const couponService = require('../services/couponService');
    const validCoupon = await couponService.validateCoupon('GAURAV5', 1000);
    assert(validCoupon.valid === true && validCoupon.discountAmount === 50, 'Coupon Gaurav5 validates with correct 5% discount (₹50 on ₹1000)');

    const invalidCoupon = await couponService.validateCoupon('FAKECOUPON', 1000);
    assert(invalidCoupon.valid === false, 'Invalid coupon is rejected');

    // 4. Inventory & Order Creation Test
    const inventoryService = require('../services/inventoryService');
    const p1 = await Product.findOne({ id: 'prod_1' });
    const initialStock = p1.stockQuantity;

    const testItems = [
      {
        productId: 'prod_1',
        name: p1.name,
        quantity: 2,
        price: p1.price,
        unitPrice: p1.price,
        unitMRP: p1.originalPrice,
        totalPrice: p1.price * 2,
        totalMRP: p1.originalPrice * 2
      }
    ];

    const testOrderId = `ZV-TEST-${Date.now()}`;
    await inventoryService.deductOrderStock(testItems, testOrderId, user);

    const p1After = await Product.findOne({ id: 'prod_1' });
    assert(p1After.stockQuantity === initialStock - 2, `Inventory deducted correctly (${initialStock} -> ${p1After.stockQuantity})`);

    // Create Order Document
    const order = await Order.create({
      orderId: testOrderId,
      user: user._id,
      items: testItems,
      shippingAddress: {
        fullName: 'Rohan Sharma',
        phone: '9876543210',
        pincode: '110001',
        street: 'Barakhamba Road',
        city: 'New Delhi',
        state: 'Delhi',
        type: 'HOME'
      },
      pricing: {
        totalMRP: p1.originalPrice * 2,
        itemsSubtotal: p1.price * 2,
        productDiscount: (p1.originalPrice - p1.price) * 2,
        couponDiscount: 0,
        prepaidDiscount: 0,
        deliveryFee: 0,
        finalAmount: p1.price * 2
      },
      totalAmount: p1.price * 2,
      status: 'CONFIRMED',
      paymentMethod: 'cod',
      paymentStatus: 'pending'
    });

    assert(order._id != null, `Order created successfully with orderId ${testOrderId}`);

    // Cancel Order & Restore Stock
    await inventoryService.restoreOrderStock(order, 'Testing Order Cancellation');
    const p1Restored = await Product.findOne({ id: 'prod_1' });
    assert(p1Restored.stockQuantity === initialStock, `Inventory restored after cancellation (${p1After.stockQuantity} -> ${p1Restored.stockQuantity})`);

    // 5. Admin Authorization Test
    const adminUser = await User.findOne({ email: 'admin@zenvoro.com' });
    assert(adminUser != null && adminUser.role === 'superadmin', 'Initial superadmin account exists and has superadmin role');

    console.log(`\n--- TEST SUMMARY: ${passed} PASSED, ${failed} FAILED ---`);
    process.exit(failed > 0 ? 1 : 0);
  } catch (err) {
    console.error('Test execution error:', err);
    process.exit(1);
  }
};

runTests();

const http = require('http');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
require('dotenv').config();

const { connectDB } = require('../config/db');
const app = require('../app');

const request = (options, postData = null) => {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode, headers: res.headers, body: parsed, raw: data });
        } catch (e) {
          resolve({ status: res.statusCode, headers: res.headers, body: null, raw: data });
        }
      });
    });
    req.on('error', (err) => reject(err));
    if (postData) {
      req.write(typeof postData === 'string' ? postData : JSON.stringify(postData));
    }
    req.end();
  });
};

const runE2ETests = async () => {
  console.log('====================================================');
  console.log('   ZENVORO WELLNESS FULL-STACK E2E HTTP TEST SUITE   ');
  console.log('====================================================\n');

  let passed = 0;
  let failed = 0;
  let server = null;

  const assert = (condition, description) => {
    if (condition) {
      console.log(`[PASS] ${description}`);
      passed++;
    } else {
      console.error(`[FAIL] ${description}`);
      failed++;
    }
  };

  try {
    // 0. Ensure Database connection and start server
    await connectDB();
    server = await new Promise((resolve) => {
      const s = app.listen(5000, '127.0.0.1', () => {
        resolve(s);
      });
    });

    // 1. Health check
    const health = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/health',
      method: 'GET'
    });
    assert(health.status === 200 && health.body?.status === 'ok', 'Health Check endpoint returns HTTP 200 OK');

    // 2. Products endpoint
    const productsRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/products',
      method: 'GET'
    });
    assert(productsRes.status === 200 && Array.isArray(productsRes.body?.data) && productsRes.body.data.length >= 3, `Products endpoint returns ${productsRes.body?.data?.length} products`);

    // 2b. Individual product detail endpoints (/prod_1, /prod_2, /prod_3)
    for (const pid of ['prod_1', 'prod_2', 'prod_3']) {
      const pRes = await request({
        hostname: '127.0.0.1',
        port: 5000,
        path: `/api/v1/products/${pid}`,
        method: 'GET'
      });
      assert(pRes.status === 200 && pRes.body?.data?.id === pid, `Product detail endpoint /api/v1/products/${pid} returns HTTP 200 OK with product data`);
    }

    // 3. Categories endpoint
    const categoriesRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/categories',
      method: 'GET'
    });
    assert(categoriesRes.status === 200 && Array.isArray(categoriesRes.body?.data) && categoriesRes.body.data.length >= 3, `Categories endpoint returns ${categoriesRes.body?.data?.length} categories`);

    // 4. Banners endpoint
    const bannersRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/banners',
      method: 'GET'
    });
    assert(bannersRes.status === 200 && bannersRes.body?.data?.heroSlides?.length >= 3, 'Banners endpoint returns hero slides & promotions');

    // 5. Coupon validation
    const couponRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/coupons/validate',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, { code: 'GAURAV5', orderSubtotal: 1000 });
    assert(couponRes.status === 200 && couponRes.body?.valid === true && couponRes.body?.discountAmount === 50, 'Coupon GAURAV5 validates with 5% discount (₹50 on ₹1000)');

    // 6. Customer Registration
    const testEmail = `patron_${Date.now()}@zenvoro.com`;
    const regRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/auth/register',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      name: 'Rohan Sharma',
      email: testEmail,
      password: 'Password123!',
      phone: '9876543210'
    });
    assert(regRes.status === 201 && regRes.body?.token && regRes.body?.user?.email === testEmail, 'Customer registration returns HTTP 201 and JWT token');
    const customerToken = regRes.body?.token;

    // 7. Customer /me profile check
    const meRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/auth/me',
      method: 'GET',
      headers: { 'Authorization': `Bearer ${customerToken}` }
    });
    assert(meRes.status === 200 && meRes.body?.user?.name === 'Rohan Sharma', 'Protected /auth/me returns authenticated customer profile');

    // 8. Add delivery address
    const addrRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/auth/addresses',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${customerToken}`
      }
    }, {
      fullName: 'Rohan Sharma',
      phone: '9876543210',
      pincode: '400001',
      street: 'Flat 102, Marine Drive',
      city: 'Mumbai',
      state: 'Maharashtra',
      type: 'HOME'
    });
    assert(addrRes.status === 201 && (addrRes.body?.addresses?.length > 0 || addrRes.body?.data?.length > 0), 'Customer address addition succeeds');

    // 9. Add to Cart
    const addCartRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/cart/add',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${customerToken}`
      }
    }, {
      productId: 'prod_1',
      quantity: 1,
      size: '30 Gummies'
    });
    assert(addCartRes.status === 200 && (addCartRes.body?.items?.length > 0 || addCartRes.body?.totalCount > 0), 'Database-backed Cart addition succeeds with server recalculated totals');

    // 10. Place Order (Checkout)
    const orderRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/orders',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${customerToken}`
      }
    }, {
      items: [{ productId: 'prod_1', quantity: 1, size: '30 Gummies' }],
      shippingAddress: {
        fullName: 'Rohan Sharma',
        phone: '9876543210',
        pincode: '400001',
        street: 'Flat 102, Marine Drive',
        city: 'Mumbai',
        state: 'Maharashtra',
        type: 'HOME'
      },
      paymentMethod: 'cod',
      couponCode: 'GAURAV5'
    });
    assert(orderRes.status === 201 && orderRes.body?.orderId?.startsWith('ZV-'), `Order creation succeeds with server price lock (Order #${orderRes.body?.orderId})`);
    const createdOrderId = orderRes.body?.orderId;

    // 11. Track Order
    const trackRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: `/api/v1/orders/track/${createdOrderId}`,
      method: 'GET',
      headers: { 'Authorization': `Bearer ${customerToken}` }
    });
    assert(trackRes.status === 200 && (trackRes.body?.order?.orderId === createdOrderId || trackRes.body?.order?.id === createdOrderId), 'Public/Authenticated Order Tracking returns order timeline and status');

    // 12. Admin Authentication
    const adminLoginRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, {
      email: 'admin@zenvoro.com',
      password: 'Admin@Zenvoro2026!'
    });
    assert(adminLoginRes.status === 200 && adminLoginRes.body?.user?.role === 'superadmin', 'Admin Login succeeds with superadmin role');
    const adminToken = adminLoginRes.body?.token;

    // 13. Admin Dashboard Metrics
    const dashRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/admin/dashboard',
      method: 'GET',
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    assert(dashRes.status === 200 && dashRes.body?.data?.totalOrders >= 1, `Admin Dashboard returns verified business metrics (Total Revenue: ₹${dashRes.body?.data?.totalRevenue})`);

    // 14. Admin Orders & Status Update
    const adminOrdersRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/admin/orders',
      method: 'GET',
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    assert(adminOrdersRes.status === 200 && (adminOrdersRes.body?.orders?.length >= 1 || adminOrdersRes.body?.data?.length >= 1), 'Admin Orders endpoint returns order fulfillment queue');

    // Update status to SHIPPED
    const statusUpdateRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: `/api/v1/admin/orders/${createdOrderId}/status`,
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`
      }
    }, {
      status: 'SHIPPED',
      carrier: 'Delhivery Express',
      trackingNumber: 'DLV987654321IN',
      note: 'Dispatched via express air logistics'
    });
    assert(statusUpdateRes.status === 200 && statusUpdateRes.body?.order?.status === 'SHIPPED', 'Admin updates order status to SHIPPED with courier tracking info');

    // 15. Admin Customers
    const adminCustRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/admin/customers',
      method: 'GET',
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    assert(adminCustRes.status === 200 && Array.isArray(adminCustRes.body?.data), 'Admin Customers endpoint returns clientele directory');

    // 16. Admin Coupons
    const adminCoupRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/admin/coupons',
      method: 'GET',
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    assert(adminCoupRes.status === 200 && Array.isArray(adminCoupRes.body?.data), 'Admin Coupons endpoint returns active discount codes');

    // 17. Security: Unauthorized access blocked without token
    const unauthRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/admin/dashboard',
      method: 'GET'
    });
    assert(unauthRes.status === 401, 'Admin APIs strictly reject unauthenticated requests with HTTP 401');

    // 18. Security: Customer cannot access Admin API
    const forbiddenRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/admin/dashboard',
      method: 'GET',
      headers: { 'Authorization': `Bearer ${customerToken}` }
    });
    assert(forbiddenRes.status === 403, 'Role-based authorization rejects non-admin customers with HTTP 403');

    // 19. Public Policies API
    const policyRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/policies',
      method: 'GET'
    });
    assert(policyRes.status === 200 && Array.isArray(policyRes.body?.policies), 'Public Legal Policies endpoint returns active versions');

    // 20. Public About CMS API
    const aboutRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/v1/about',
      method: 'GET'
    });
    assert(aboutRes.status === 200 && aboutRes.body?.about, 'Public About Us CMS content endpoint returns brand manifesto');

    console.log(`\n====================================================`);
    console.log(`   E2E RESULTS: ${passed} PASSED, ${failed} FAILED`);
    console.log(`====================================================\n`);

    if (server) server.close();
    process.exit(failed > 0 ? 1 : 0);
  } catch (err) {
    console.error('E2E Test Suite Error:', err);
    if (server) server.close();
    process.exit(1);
  }
};

runE2ETests();

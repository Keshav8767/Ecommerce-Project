import { createClient } from '@supabase/supabase-js';
import axios from 'axios';

const supabaseUrl = 'https://nmrkvpfkjatnfuqzzskz.supabase.co';
const supabaseKey = 'sb_publishable_0HAkwW4jth2-SOpS2VnHiQ_U4FzkCbj';
const supabase = createClient(supabaseUrl, supabaseKey);
const API_URL = 'http://localhost:3000/api';

console.log('\n🔒 SECURITY TEST SUITE\n');
console.log('=' .repeat(60));

// Test 1: Unauthorized requests should be rejected
console.log('\n📌 TEST 1: Requests without token should return 401');
try {
  await axios.get(`${API_URL}/cart-items`);
  console.log('❌ FAILED: Request succeeded without auth token');
} catch (error) {
  if (error.response?.status === 401) {
    console.log('✅ PASSED: Cart endpoint rejected unauthorized request');
  } else {
    console.log(`❌ FAILED: Expected 401, got ${error.response?.status}`);
  }
}

try {
  await axios.get(`${API_URL}/orders`);
  console.log('❌ FAILED: Request succeeded without auth token');
} catch (error) {
  if (error.response?.status === 401) {
    console.log('✅ PASSED: Orders endpoint rejected unauthorized request');
  } else {
    console.log(`❌ FAILED: Expected 401, got ${error.response?.status}`);
  }
}

// Test 2: Create two test users
console.log('\n📌 TEST 2: Creating two test accounts');
const user1Email = `testuser1_${Date.now()}@test.com`;
const user2Email = `testuser2_${Date.now()}@test.com`;
const password = 'password123';

const { data: user1Data, error: user1Error } = await supabase.auth.signUp({
  email: user1Email,
  password: password,
});

if (user1Error) {
  console.log('❌ FAILED: Could not create User 1:', user1Error.message);
  process.exit(1);
}

const user1Token = user1Data.session.access_token;
const user1Id = user1Data.user.id;
console.log(`✅ User 1 created: ${user1Email}`);
console.log(`   User ID: ${user1Id}`);

const { data: user2Data, error: user2Error } = await supabase.auth.signUp({
  email: user2Email,
  password: password,
});

if (user2Error) {
  console.log('❌ FAILED: Could not create User 2:', user2Error.message);
  process.exit(1);
}

const user2Token = user2Data.session.access_token;
const user2Id = user2Data.user.id;
console.log(`✅ User 2 created: ${user2Email}`);
console.log(`   User ID: ${user2Id}`);

// Test 3: User 1 adds items to cart
console.log('\n📌 TEST 3: User 1 adds products to cart');
const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6'; // Athletic Cotton Socks
const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d'; // Intermediate Composite Basketball

try {
  await axios.post(`${API_URL}/cart-items`, 
    { productId: productId1, quantity: 2 },
    { headers: { Authorization: `Bearer ${user1Token}` } }
  );
  console.log('✅ User 1 added product 1 to cart');

  await axios.post(`${API_URL}/cart-items`, 
    { productId: productId2, quantity: 1 },
    { headers: { Authorization: `Bearer ${user1Token}` } }
  );
  console.log('✅ User 1 added product 2 to cart');
} catch (error) {
  console.log('❌ FAILED:', error.response?.data || error.message);
}

// Test 4: User 2 adds different items
console.log('\n📌 TEST 4: User 2 adds different products to cart');
const productId3 = '83d4ca15-0f35-48f5-b7a3-1ea210004f2e'; // Black and Gray Athletic Cotton Socks

try {
  await axios.post(`${API_URL}/cart-items`, 
    { productId: productId3, quantity: 3 },
    { headers: { Authorization: `Bearer ${user2Token}` } }
  );
  console.log('✅ User 2 added product to cart');
} catch (error) {
  console.log('❌ FAILED:', error.response?.data || error.message);
}

// Test 5: User 1 and User 2 add SAME product
console.log('\n📌 TEST 5: Both users add the same product');
const sharedProductId = '15b6fc6f-327a-4ec4-896f-486349e85a3d'; // Basketball

try {
  await axios.post(`${API_URL}/cart-items`, 
    { productId: sharedProductId, quantity: 1 },
    { headers: { Authorization: `Bearer ${user1Token}` } }
  );
  console.log('✅ User 1 added shared product');

  await axios.post(`${API_URL}/cart-items`, 
    { productId: sharedProductId, quantity: 1 },
    { headers: { Authorization: `Bearer ${user2Token}` } }
  );
  console.log('✅ User 2 added same shared product');
  console.log('✅ PASSED: Both users can add the same product independently');
} catch (error) {
  console.log('❌ FAILED:', error.response?.data || error.message);
}

// Test 6: Verify cart isolation
console.log('\n📌 TEST 6: Verify cart isolation between users');
try {
  const user1Cart = await axios.get(`${API_URL}/cart-items`, {
    headers: { Authorization: `Bearer ${user1Token}` }
  });
  console.log(`User 1 cart has ${user1Cart.data.length} items`);

  const user2Cart = await axios.get(`${API_URL}/cart-items`, {
    headers: { Authorization: `Bearer ${user2Token}` }
  });
  console.log(`User 2 cart has ${user2Cart.data.length} items`);

  if (user1Cart.data.length > 0 && user2Cart.data.length > 0) {
    const cartsAreDifferent = JSON.stringify(user1Cart.data) !== JSON.stringify(user2Cart.data);
    if (cartsAreDifferent) {
      console.log('✅ PASSED: Carts are isolated between users');
    } else {
      console.log('❌ FAILED: Both users see the same cart');
    }
  }
} catch (error) {
  console.log('❌ FAILED:', error.response?.data || error.message);
}

// Test 7: User 1 places order
console.log('\n📌 TEST 7: User 1 places an order');
let user1OrderId;
try {
  const orderResponse = await axios.post(`${API_URL}/orders`, {}, {
    headers: { Authorization: `Bearer ${user1Token}` }
  });
  user1OrderId = orderResponse.data.id;
  console.log(`✅ User 1 placed order: ${user1OrderId}`);

  // Verify cart is cleared
  const user1CartAfter = await axios.get(`${API_URL}/cart-items`, {
    headers: { Authorization: `Bearer ${user1Token}` }
  });
  if (user1CartAfter.data.length === 0) {
    console.log('✅ PASSED: User 1 cart cleared after order');
  } else {
    console.log('❌ FAILED: User 1 cart not cleared');
  }
} catch (error) {
  console.log('❌ FAILED:', error.response?.data || error.message);
}

// Test 8: Verify User 2 cart unchanged
console.log('\n📌 TEST 8: Verify User 2 cart unchanged after User 1 order');
try {
  const user2Cart = await axios.get(`${API_URL}/cart-items`, {
    headers: { Authorization: `Bearer ${user2Token}` }
  });
  if (user2Cart.data.length > 0) {
    console.log('✅ PASSED: User 2 cart unchanged (still has items)');
  } else {
    console.log('❌ FAILED: User 2 cart was cleared');
  }
} catch (error) {
  console.log('❌ FAILED:', error.response?.data || error.message);
}

// Test 9: User 2 places order
console.log('\n📌 TEST 9: User 2 places an order');
let user2OrderId;
try {
  const orderResponse = await axios.post(`${API_URL}/orders`, {}, {
    headers: { Authorization: `Bearer ${user2Token}` }
  });
  user2OrderId = orderResponse.data.id;
  console.log(`✅ User 2 placed order: ${user2OrderId}`);
} catch (error) {
  console.log('❌ FAILED:', error.response?.data || error.message);
}

// Test 10: Verify order isolation
console.log('\n📌 TEST 10: Verify order isolation between users');
try {
  const user1Orders = await axios.get(`${API_URL}/orders`, {
    headers: { Authorization: `Bearer ${user1Token}` }
  });
  console.log(`User 1 sees ${user1Orders.data.length} order(s)`);

  const user2Orders = await axios.get(`${API_URL}/orders`, {
    headers: { Authorization: `Bearer ${user2Token}` }
  });
  console.log(`User 2 sees ${user2Orders.data.length} order(s)`);

  const user1SeesOnlyTheirOrder = user1Orders.data.every(o => o.userId === user1Id);
  const user2SeesOnlyTheirOrder = user2Orders.data.every(o => o.userId === user2Id);

  if (user1SeesOnlyTheirOrder && user2SeesOnlyTheirOrder) {
    console.log('✅ PASSED: Users only see their own orders');
  } else {
    console.log('❌ FAILED: Users can see other users\' orders');
  }
} catch (error) {
  console.log('❌ FAILED:', error.response?.data || error.message);
}

// Test 11: User 2 tries to access User 1's order
console.log('\n📌 TEST 11: User 2 tries to access User 1\'s order');
try {
  await axios.get(`${API_URL}/orders/${user1OrderId}`, {
    headers: { Authorization: `Bearer ${user2Token}` }
  });
  console.log('❌ FAILED: User 2 accessed User 1\'s order');
} catch (error) {
  if (error.response?.status === 404) {
    console.log('✅ PASSED: User 2 cannot access User 1\'s order (404)');
  } else {
    console.log(`❌ FAILED: Expected 404, got ${error.response?.status}`);
  }
}

// Test 12: Malicious userId in request body should be ignored
console.log('\n📌 TEST 12: Malicious userId in request body');
const fakeUserId = 'fake-user-id-12345';
try {
  await axios.post(`${API_URL}/cart-items`, 
    { productId: productId1, quantity: 1, userId: fakeUserId },
    { headers: { Authorization: `Bearer ${user1Token}` } }
  );

  const cart = await axios.get(`${API_URL}/cart-items`, {
    headers: { Authorization: `Bearer ${user1Token}` }
  });

  const allItemsBelongToUser1 = cart.data.every(item => item.userId === user1Id);
  if (allItemsBelongToUser1) {
    console.log('✅ PASSED: Fake userId in body was ignored');
  } else {
    console.log('❌ FAILED: Fake userId was used');
  }
} catch (error) {
  console.log('❌ FAILED:', error.response?.data || error.message);
}

// Test 13: Reset database route should be protected
console.log('\n📌 TEST 13: Reset database route protection');
try {
  await axios.post(`${API_URL}/reset`);
  console.log('❌ FAILED: Reset succeeded (should be disabled)');
} catch (error) {
  if (error.response?.status === 403) {
    console.log('✅ PASSED: Reset route is disabled (403)');
  } else {
    console.log(`⚠️  WARNING: Unexpected status ${error.response?.status}`);
  }
}

console.log('\n' + '='.repeat(60));
console.log('\n✅ SECURITY TEST SUITE COMPLETE\n');

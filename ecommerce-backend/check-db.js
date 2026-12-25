import pg from 'pg';

const client = new pg.Client({
  host: 'db.nmrkvpfkjatnfuqzzskz.supabase.co',
  port: 5432,
  user: 'postgres',
  password: 'Keshav.Mali@899',
  database: 'postgres',
  ssl: { rejectUnauthorized: false }
});

await client.connect();

// Check userId column in Orders table
const ordersResult = await client.query(`
  SELECT column_name, data_type 
  FROM information_schema.columns 
  WHERE table_name = 'Orders' AND column_name = 'userId'
`);

console.log('\n=== Orders Table - userId column ===');
if (ordersResult.rows.length > 0) {
  console.log('✅ userId column EXISTS');
  console.log('Data type:', ordersResult.rows[0].data_type);
} else {
  console.log('❌ userId column DOES NOT EXIST');
}

// Check all columns in Orders table
const allColumns = await client.query(`
  SELECT column_name, data_type 
  FROM information_schema.columns 
  WHERE table_name = 'Orders'
  ORDER BY ordinal_position
`);

console.log('\n=== All columns in Orders table ===');
allColumns.rows.forEach(row => {
  console.log(`- ${row.column_name} (${row.data_type})`);
});

// Check CartItems table
const cartColumns = await client.query(`
  SELECT column_name, data_type 
  FROM information_schema.columns 
  WHERE table_name = 'CartItems'
  ORDER BY ordinal_position
`);

console.log('\n=== CartItems Table Structure ===');
if (cartColumns.rows.length > 0) {
  cartColumns.rows.forEach(row => {
    console.log(`- ${row.column_name} (${row.data_type})`);
  });
  
  const hasUserId = cartColumns.rows.some(row => row.column_name === 'userId');
  const hasSessionId = cartColumns.rows.some(row => row.column_name === 'sessionId');
  
  console.log('\n=== Cart User Isolation ===');
  console.log('Has userId column:', hasUserId ? '✅ YES' : '❌ NO');
  console.log('Has sessionId column:', hasSessionId ? '✅ YES' : '❌ NO');
  
  if (!hasUserId && !hasSessionId) {
    console.log('⚠️  WARNING: Cart is SHARED between all users (no isolation)');
  }
} else {
  console.log('Table does not exist or has no columns');
}

await client.end();

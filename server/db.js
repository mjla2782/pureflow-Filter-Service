import { execSync } from 'child_process'

const DB_PATH = '/home/team/shared/.data/pureflow.db'

// Utility to run team-db queries
export function query(sql) {
  try {
    const result = execSync(`team-db "${sql.replace(/"/g, '\\"')}"`, {
      encoding: 'utf-8',
      timeout: 10000,
    })
    return JSON.parse(result)
  } catch (err) {
    console.error('DB query error:', err.message)
    throw err
  }
}

// Initialize database tables
export function initDB() {
  const statements = [
    `CREATE TABLE IF NOT EXISTS customers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT,
      address TEXT,
      city TEXT,
      zip TEXT,
      password_hash TEXT NOT NULL,
      filter_size TEXT,
      air_handler_model TEXT,
      filter_tier TEXT DEFAULT 'premium',
      schedule TEXT DEFAULT 'monthly',
      multi_unit_count INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS subscriptions (
      id TEXT PRIMARY KEY,
      customer_id TEXT NOT NULL,
      stripe_subscription_id TEXT,
      status TEXT DEFAULT 'active',
      next_delivery TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (customer_id) REFERENCES customers(id)
    )`,
    `CREATE TABLE IF NOT EXISTS deliveries (
      id TEXT PRIMARY KEY,
      customer_id TEXT NOT NULL,
      scheduled_date TEXT,
      completed_date TEXT,
      inspection_notes TEXT,
      status TEXT DEFAULT 'scheduled',
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (customer_id) REFERENCES customers(id)
    )`,
    `CREATE TABLE IF NOT EXISTS service_areas (
      id TEXT PRIMARY KEY,
      zip TEXT NOT NULL,
      city TEXT,
      state TEXT DEFAULT 'CA'
    )`,
    `CREATE TABLE IF NOT EXISTS referrals (
      id TEXT PRIMARY KEY,
      referrer_id TEXT NOT NULL,
      referred_email TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (referrer_id) REFERENCES customers(id)
    )`,
  ]

  for (const stmt of statements) {
    try {
      query(stmt)
    } catch (err) {
      console.error('Failed to create table:', err.message)
    }
  }

  // Seed service areas if empty
  const count = query('SELECT COUNT(*) as cnt FROM service_areas')
  if (count[0]?.cnt === 0) {
    const zips = [
      ['94501', 'Alameda'], ['94502', 'Alameda'], ['94601', 'Oakland'],
      ['94602', 'Oakland'], ['94607', 'Oakland'], ['94608', 'Oakland'],
      ['94609', 'Oakland'], ['94610', 'Oakland'], ['94611', 'Oakland'],
      ['94612', 'Oakland'], ['94618', 'Oakland'], ['94619', 'Oakland'],
      ['94702', 'Berkeley'], ['94703', 'Berkeley'], ['94704', 'Berkeley'],
      ['94705', 'Berkeley'], ['94706', 'Albany'], ['94707', 'Berkeley'],
      ['94708', 'Berkeley'], ['94709', 'Berkeley'], ['94710', 'Berkeley'],
      ['94801', 'Richmond'], ['94803', 'Richmond'], ['94804', 'Richmond'],
      ['94805', 'Richmond'], ['94806', 'Richmond'],
      ['94536', 'Fremont'], ['94538', 'Fremont'], ['94539', 'Fremont'],
      ['94541', 'Hayward'], ['94542', 'Hayward'], ['94544', 'Hayward'],
      ['94545', 'Hayward'], ['94546', 'Hayward'],
      ['94552', 'Castro Valley'], ['94555', 'Fremont'],
      ['94560', 'Newark'], ['94577', 'San Leandro'],
      ['94578', 'San Leandro'], ['94579', 'San Leandro'],
      ['94580', 'San Leandro'], ['94587', 'Union City'],
      ['94588', 'Pleasanton'], ['94606', 'Oakland'], ['94621', 'Oakland'],
    ]
    for (const [zip, city] of zips) {
      const id = `sa_${zip}`
      query(`INSERT INTO service_areas (id, zip, city, state) VALUES ('${id}', '${zip}', '${city}', 'CA')`)
    }
    console.log(`Seeded ${zips.length} service areas`)
  }

  console.log('Database initialized successfully')
}
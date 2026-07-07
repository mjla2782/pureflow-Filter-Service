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
      ['71037', 'Haughton'], ['71037', 'Red Chute'],
      ['71006', 'Benton'],
      ['71111', 'Bossier City'], ['71112', 'Bossier City'],
      ['71105', 'Shreveport'], ['71106', 'Shreveport'],
      ['71107', 'Shreveport'], ['71108', 'Shreveport'],
      ['71109', 'Shreveport'], ['71115', 'Shreveport'],
      ['71118', 'Shreveport'], ['71119', 'Shreveport'],
      ['71055', 'Minden'], ['71055', 'Dixie Inn'],
    ]
    for (const [zip, city] of zips) {
      const id = `sa_${zip}_${city.replace(/[^a-zA-Z]/g, '')}`
      query(`INSERT INTO service_areas (id, zip, city, state) VALUES ('${id}', '${zip}', '${city}', 'LA')`)
    }
    console.log(`Seeded ${zips.length} service areas`)
  }

  console.log('Database initialized successfully')
}
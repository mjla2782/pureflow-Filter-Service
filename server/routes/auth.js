import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'
import { query } from '../db.js'
import { generateToken } from '../auth.js'

const router = Router()

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, phone, password, address, city, zip, filterSize, airHandlerModel, filterTier, schedule } = req.body

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' })
    }

    // Check if email already exists
    const existing = query(`SELECT id FROM customers WHERE email = '${email}'`)
    if (existing.length > 0) {
      return res.status(409).json({ error: 'An account with this email already exists' })
    }

    // Hash password
    const salt = await bcrypt.genSalt(10)
    const passwordHash = await bcrypt.hash(password, salt)

    // Create customer
    const id = uuidv4()
    const safeName = name.replace(/'/g, "''")
    const safeEmail = email.replace(/'/g, "''")
    const safePhone = (phone || '').replace(/'/g, "''")
    const safeAddress = (address || '').replace(/'/g, "''")
    const safeCity = (city || '').replace(/'/g, "''")
    const safeZip = (zip || '').replace(/'/g, "''")
    const safeFilterSize = (filterSize || '').replace(/'/g, "''")
    const safeModel = (airHandlerModel || '').replace(/'/g, "''")

    query(`
      INSERT INTO customers (id, name, email, phone, address, city, zip, password_hash, filter_size, air_handler_model, filter_tier, schedule)
      VALUES ('${id}', '${safeName}', '${safeEmail}', '${safePhone}', '${safeAddress}', '${safeCity}', '${safeZip}', '${passwordHash}', '${safeFilterSize}', '${safeModel}', '${filterTier || 'premium'}', '${schedule || 'monthly'}')
    `)

    // Create subscription record
    const subId = uuidv4()
    query(`
      INSERT INTO subscriptions (id, customer_id, status)
      VALUES ('${subId}', '${id}', 'active')
    `)

    const token = generateToken({ id, email })

    res.status(201).json({
      token,
      customer: { id, name, email, phone, address, city, zip, filterSize: safeFilterSize, filterTier: filterTier || 'premium', schedule: schedule || 'monthly' }
    })
  } catch (err) {
    console.error('Signup error:', err)
    res.status(500).json({ error: 'Failed to create account' })
  }
})

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    const safeEmail = email.replace(/'/g, "''")
    const customers = query(`SELECT * FROM customers WHERE email = '${safeEmail}'`)

    if (customers.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    const customer = customers[0]
    const valid = await bcrypt.compare(password, customer.password_hash)

    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    const token = generateToken({ id: customer.id, email: customer.email })

    res.json({
      token,
      customer: {
        id: customer.id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        city: customer.city,
        zip: customer.zip,
        filterSize: customer.filter_size,
        airHandlerModel: customer.air_handler_model,
        filterTier: customer.filter_tier,
        schedule: customer.schedule,
        multiUnitCount: customer.multi_unit_count,
      }
    })
  } catch (err) {
    console.error('Login error:', err)
    res.status(500).json({ error: 'Failed to log in' })
  }
})

export default router
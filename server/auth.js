import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'pureflow-dev-secret-change-in-production'
const JWT_EXPIRY = '30d'

export function generateToken(customer) {
  return jwt.sign(
    { id: customer.id, email: customer.email },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRY }
  )
}

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' })
  }

  const token = header.split(' ')[1]
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.user = decoded
    next()
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' })
  }
}
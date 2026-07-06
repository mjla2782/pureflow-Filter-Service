import { Router } from 'express'
import { query } from '../db.js'

const router = Router()

// GET /api/zip-check/:zip — Check if a ZIP code is served
router.get('/:zip', (req, res) => {
  try {
    const { zip } = req.params
    const areas = query(`SELECT * FROM service_areas WHERE zip = '${zip.replace(/'/g, "''")}'`)
    res.json({
      available: areas.length > 0,
      city: areas.length > 0 ? areas[0].city : null,
      zip,
    })
  } catch (err) {
    console.error('ZIP check error:', err)
    res.status(500).json({ error: 'Failed to check ZIP code' })
  }
})

export default router
import jwt from 'jsonwebtoken'

export function authenticate(req, res, next) {
  const authorization = req.headers.authorization

  if (!authorization?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication required' })
  }

  const secret = process.env.JWT_SECRET

  if (!secret) {
    console.error('JWT_SECRET is not configured')
    return res.status(500).json({ message: 'Authentication service is unavailable' })
  }

  try {
    const token = authorization.slice('Bearer '.length)
    const payload = jwt.verify(token, secret)
    req.userId = payload.id
    return next()
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' })
  }
}

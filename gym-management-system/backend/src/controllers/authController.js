import jwt from 'jsonwebtoken'
import User from '../models/User.js'

function createToken(userId) {
  const secret = process.env.JWT_SECRET

  if (!secret) {
    throw new Error('JWT_SECRET is not configured')
  }

  return jwt.sign({ id: userId }, secret, { expiresIn: '7d' })
}

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
  }
}

export async function register(req, res) {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' })
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const existingUser = await User.findOne({ email: normalizedEmail })

    if (existingUser) {
      return res.status(409).json({ message: 'An account with this email already exists' })
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
    })

    return res.status(201).json({
      token: createToken(user._id),
      user: publicUser(user),
    })
  } catch (error) {
    console.error('Registration failed:', error)
    return res.status(500).json({ message: 'Unable to create account' })
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() })
    const passwordMatches = user ? await user.comparePassword(password) : false

    if (!user || !passwordMatches) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    return res.json({
      token: createToken(user._id),
      user: publicUser(user),
    })
  } catch (error) {
    console.error('Login failed:', error)
    return res.status(500).json({ message: 'Unable to log in' })
  }
}

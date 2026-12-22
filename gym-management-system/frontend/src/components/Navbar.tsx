import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth()

  return (
    <nav className="navbar">
      <Link className="brand" to="/">
        Gym Management
      </Link>
      {isAuthenticated ? (
        <button className="link-button" type="button" onClick={logout}>
          Log out
        </button>
      ) : (
        <div className="nav-links">
          <Link to="/login">Log in</Link>
          <Link to="/register">Register</Link>
        </div>
      )}
    </nav>
  )
}

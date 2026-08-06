import { Link } from 'react-router-dom'
import Logo from '../components/Logo'

export default function HomePage() {
  return (
    <div className="home-page">
      <Logo />
      <nav className="home-nav">
        <Link to="/reading" className="nav-button">
          타로리딩
        </Link>
        <Link to="/fortune" className="nav-button">
          운세
        </Link>
      </nav>
    </div>
  )
}

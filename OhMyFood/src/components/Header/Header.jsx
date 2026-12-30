import { Link, useLocation } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import './Header.css'

function Header() {
  const { pathname } = useLocation()

  if (pathname !== "/") {
    return (
      <header>
        <div className="logoRestaurant">
          <Link to="/" aria-label="Retour à l'accueil">
              <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
          </Link>
          <h1>OhMyFood</h1>
        </div>
      </header>
    )
  }

  else {
    return (
      <header>
        <div className="logo">
          <span>OhMyFood</span>
        </div>
      </header>
    )
  }
  
}

export default Header

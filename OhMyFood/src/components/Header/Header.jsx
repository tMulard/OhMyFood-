import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import './Header.css'

function Header() {

  if (window.location.pathname !== "/") {
    return (
      <header>
        <div class="logorestaurant">
          <Link to="/">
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
        <div class="logo">
          <span>OhMyFood</span>
        </div>
      </header>
    )
  }
  
}

export default Header

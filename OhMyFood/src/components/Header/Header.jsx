import { Link } from 'react-router'
import './Header.css'

function Header() {
  

  return (
    <header>
      <div class="logoRestaurant">
        <Link to="/">
            <i class="fa fa-arrow-left"></i>
        </Link>
        <h1>OhMyFood</h1>
      </div>
    </header>
  )
}

export default Header

import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  

  return (
    <>
      <div class="logoRestaurant">
        <Link to="/">
            <i class="fa fa-arrow-left"></i>
        </Link>
        <h1>OhMyFood</h1>
      </div>
    </>
  )
}

export default Header

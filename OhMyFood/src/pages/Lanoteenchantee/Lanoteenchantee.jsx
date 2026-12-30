
import ListItem from '../../components/ListItem/ListItem';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-solid-svg-icons'
import './Lanoteenchantee.css'
import image from '../../assets/restaurants/stil-u2Lp8tXIcjw-unsplash.jpg'

function Lanoteenchantee() {
  

  return (
    <>
      <div class="RestaurantDisplay">
        <img src={image} />

        <section class="Order">
          <div class="restaurantTitle">
            <h1>La note enchantée</h1>
            <div class="LikeRestaurant">
              <input type="checkbox" id="L6" />
              <label for="L6" id="Li6">
                <FontAwesomeIcon icon={faHeart} aria-hidden="true" />
              </label>
            </div>
          </div>
          <div class="RestaurantMenu">
            <div class="dishPick" id="appetisers">
              <div class="AppetiserList">
                <h3>ENTREES</h3>
                <ListItem page="Lanoteenchantee" id={1} />
                <ListItem page="Lanoteenchantee" id={2} />
                <ListItem page="Lanoteenchantee" id={3} />
                <ListItem page="Lanoteenchantee" id={4} />
              </div>
            </div>

            <div class="dishPick" id="dishes">
              <div class="DishList">
                <h3>PLATS</h3>
                <ListItem page="Lanoteenchantee" id={5} />
                <ListItem page="Lanoteenchantee" id={6} />
                <ListItem page="Lanoteenchantee" id={7} />
              </div>
            </div>

            <div class="dishPick" id="desserts">
              <div class="DessertList">
                <h3>DESSERTS</h3>
                <ListItem page="Lanoteenchantee" id={8} />
                <ListItem page="Lanoteenchantee" id={9} />
                <ListItem page="Lanoteenchantee" id={10} />
              </div>
            </div>
              
            <div class="OrderButton">
              <input type="checkbox" id="OrderInput" />
              <label for="OrderInput">Commander</label>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Lanoteenchantee

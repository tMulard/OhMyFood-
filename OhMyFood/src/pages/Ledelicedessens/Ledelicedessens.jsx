
import ListItem from '../../components/ListItem/ListItem.jsx'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-solid-svg-icons'
import './Ledelicedessens.css'
import image from '../../assets/restaurants/louis-hansel-shotsoflouis-qNBGVyOCY8Q-unsplash.jpg'
function Ledelicedessens() {
  

  return (
    <>
      <div class="RestaurantDisplay">
        <img src={image} />

        <section class="Order">
          <div class="restaurantTitle">
            <h1>Le délice des sens</h1>
            <div class="LikeRestaurant">
              <input type="checkbox" id="L8" />
              <label for="L8" id="Li8">
                <FontAwesomeIcon icon={faHeart} aria-hidden="true" />
              </label>
            </div>
          </div>
          <div class="RestaurantMenu">
            <div class="dishPick" id="appetisers">
              <div class="AppetiserList">
                <h3>ENTREES</h3>
                <ListItem page="Ledelicedessens" id={1} />
                <ListItem page="Ledelicedessens" id={2} />
                <ListItem page="Ledelicedessens" id={3} />
              </div>
            </div>

            <div class="dishPick" id="dishes">
              <div class="DishList">
                <h3>PLATS</h3>
                <ListItem page="Ledelicedessens" id={4} />
                <ListItem page="Ledelicedessens" id={5} />
                <ListItem page="Ledelicedessens" id={6} />
              </div>
            </div>

            <div class="dishPick" id="desserts">
              <div class="DessertList">
                <h3>DESSERTS</h3>
                <ListItem page="Ledelicedessens" id={7} />
                <ListItem page="Ledelicedessens" id={8} />
                <ListItem page="Ledelicedessens" id={9} />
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

export default Ledelicedessens


import ListItem from '../../components/ListItem/ListItem';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-solid-svg-icons'
import './Alafrancaise.css'
import image from '../../assets/restaurants/toa-heftiba-DQKerTsQwi0-unsplash.jpg'

function Alafrancaise() {
  

  return (
    <>
      <div class="RestaurantDisplay">
        <img src={image} />

        <section class="Order">
          <div class="restaurantTitle">
            <h1>A la française</h1>
            <div class="LikeRestaurant">
              <input type="checkbox" id="L5" />
              <label for="L5" id="Li5">
                <FontAwesomeIcon icon={faHeart} aria-hidden="true" />
              </label>
            </div>
          </div>
          <div class="RestaurantMenu">
            <div class="dishPick" id="appetisers">
              <div class="AppetiserList">
                <h3>ENTREES</h3>
                <ListItem page="Alafrancaise" id={1} />
                <ListItem page="Alafrancaise" id={2} />
                <ListItem page="Alafrancaise" id={3} />
              </div>
            </div>

            <div class="dishPick" id="dishes">
              <div class="DishList">
                <h3>PLATS</h3>
                <ListItem page="Alafrancaise" id={4} />
                <ListItem page="Alafrancaise" id={5} />
                <ListItem page="Alafrancaise" id={6} />
              </div>
            </div>

            <div class="dishPick" id="desserts">
              <div class="DessertList">
                <h3>DESSERTS</h3>
                <ListItem page="Alafrancaise" id={7} />
                <ListItem page="Alafrancaise" id={8} />
                <ListItem page="Alafrancaise" id={9} />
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

export default Alafrancaise

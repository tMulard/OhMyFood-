
import ListItem from '../../components/ListItem/ListItem'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-solid-svg-icons'
import './Lapalettedugout.css'
import image from '../../assets/restaurants/jay-wennington-N_Y88TWmGwA-unsplash.jpg'

function Lapalettedugout() {
  

  return (
    <>
    <div class="RestaurantDisplay">
      <img src={image} />
      
      <section class="Order">
        <div class="restaurantTitle">
          <h1>La palette du gôut</h1>
          <div class="LikeRestaurant">
            <input type="checkbox" id="L7"/>
            <label for="L7" id="Li7">
              <FontAwesomeIcon icon={faHeart} aria-hidden="true" />
            </label>
        </div>
        </div>
        <div class="RestaurantMenu">
          <div class="dishPick" id="appetisers">
            <div class="AppetiserList">
              <h3>ENTREES</h3>
              <ListItem page="Lapalettedugout" id={1} />
              <ListItem page="Lapalettedugout" id={2} />
              <ListItem page="Lapalettedugout" id={3} />
            </div>
          </div>
      
          <div class="dishPick" id="dishes">
            <div class="DishList">
              <h3>PLATS</h3>
              <ListItem page="Lapalettedugout" id={4} />
              <ListItem page="Lapalettedugout" id={5} />
              <ListItem page="Lapalettedugout" id={6} />
            </div>
          </div>
        
          <div class="dishPick" id="desserts">
            <div class="DessertList">
              <h3>DESSERTS</h3>
              <ListItem page="Lapalettedugout" id={7} />
              <ListItem page="Lapalettedugout" id={8} />
              <ListItem page="Lapalettedugout" id={9} />
            </div>
          </div>
        </div>
                
        <div class="OrderButton">
          <input type="checkbox" id="OrderInput"/>
          <label for="OrderInput">Commander</label>
        </div>
      </section>
    </div>
    </>
  )
}

export default Lapalettedugout

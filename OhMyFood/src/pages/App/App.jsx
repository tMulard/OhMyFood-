
import InstructionItemContainer from '../../components/InstructionItemContainer/InstructionItemContainer';
import RestaurantItem from '../../components/RestaurantItem/RestaurantItem';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot } from '@fortawesome/free-solid-svg-icons'
import './App.css'

function App() {

  return (
    <>
      <div class="loaderContainer">
        <span class="cover"></span>
        <span class="loader"></span>
      </div>
      <section class="Search">
        <div class="City">
          <FontAwesomeIcon icon={faLocationDot} size="lg" aria-hidden="true" />
          <p>Paris, Belleville</p>
        </div>
        <div class="Finder">
          <h1>Réservez le menu qui vous convient</h1>
          <p>
            Découvrez des restaurants d'exception, sélectionnés par nos soins.
          </p>
          <div class="explore">
            <input
              type="button"
              id="Explore"
              value="Explorer nos restaurants"
            />
            <label for="Explore" id="ExploreButton">
              Explorer nos restaurants
            </label>
          </div>
        </div>
      </section>

      <section class="Fonctionnement">
        <h2>Fonctionnement</h2>
        <div class="InstructionContainer">
          <InstructionItemContainer id={1} />
          <InstructionItemContainer id={2} />
          <InstructionItemContainer id={3} />
        </div>
      </section>

      <section class="Restaurants">
        <h2>Restaurants</h2>
        <div class="RestaurantList">
          <RestaurantItem id={1} />
          <RestaurantItem id={2} />
          <RestaurantItem id={3} />
          <RestaurantItem id={4} />
        </div>
      </section>
    </>
  );
}

export default App

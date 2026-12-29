import { Link } from 'react-router'
import './RestaurantItem.css'

function RestaurantItem({id}) {
  let RestaurantLink, RestaurantName, RestaurantLocation

  switch (Number(id)) {
    case 1:
        RestaurantLink = '/lapalettedugout'
        RestaurantName = 'La palette du goût'
        RestaurantLocation = 'MénilMontant'
      break
    case 2:
        RestaurantLink = '/lanoteenchantee'
        RestaurantName = 'La note enchantée'
        RestaurantLocation = 'Charonne'
      break
    case 3:
        RestaurantLink = '/alafrancaise'
        RestaurantName = 'À la française'
        RestaurantLocation = 'République'
      break
    case 4:
        RestaurantLink = '/latabledesdelices'
        RestaurantName = 'La table des délices'
        RestaurantLocation = 'Bastille'
      break
    default:
        RestaurantLink = '/lapalettedugout'
        RestaurantName = 'La palette du goût'
        RestaurantLocation = 'MénilMontant'
  }

  return (
    <>
      <div class="RestaurantItem" id={`R${id}`}>
            <Link to={RestaurantLink}>
              <div class="imageRestaurant" id={`image${id}`}>
                <p class="New">Nouveau</p>
              </div>
              <div class="descriptionRestaurant">
                <div class="Texte">
                  <h3>{RestaurantName}</h3>
                  <p>{RestaurantLocation}</p>
                </div>
              </div>
            </Link>
            <div class="Like">
              <input type="checkbox" id={`L${id}`} />
              <label for={`L${id}`} id={`Li${id}`}>
                <i class="fa-solid fa-heart"></i>
              </label>
            </div>
          </div>
    </>
  )
}

export default RestaurantItem
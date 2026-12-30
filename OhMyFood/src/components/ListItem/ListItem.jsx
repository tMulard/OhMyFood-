
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-regular-svg-icons'
import './ListItem.css'

function ListItem({page, id}) {
  let itemTitle, itemDescription, itemPrice

  switch (String(page)) {
    case "Lapalettedugout":
      switch (Number(id)) {
        case 1:
          itemTitle = "Fricassée d'escargots"
          itemDescription = "Au piment d'Espelette"
          itemPrice = "25€"
          break
        case 2:
          itemTitle = "Foie gras de canard mi-cuit"
          itemDescription = "Et ses copeaux de truffe noire"
          itemPrice = "35€"
          break
        case 3:
          itemTitle = "Oeuf au plat"
          itemDescription = "Assaisonné à la truffe sur lit de..."
          itemPrice = "20€"
          break
        case 4:
          itemTitle = "Filet de boeuf aux herbes"
          itemDescription = "Accompagné de sa ribambelle de légumes"
          itemPrice = "40€"
          break
        case 5:
          itemTitle = "Parmentier de queue de boeuf"
          itemDescription = "A la truffe noire sur sa purée de panais"
          itemPrice = "35€"
          break
        case 6:
          itemTitle = "Filet de turbot"
          itemDescription = "Aux agrumes"
          itemPrice = "44€"
          break
        case 7:
          itemTitle = "Paris-Brest"
          itemDescription = "Revisité"
          itemPrice = "18€"
          break
        case 8:
          itemTitle = "Macaron au chocolat d'exception"
          itemDescription = "Et glace à la vanille de Madagascar"
          itemPrice = "22€"
          break
        case 9:
          itemTitle = "Mousse au chocolat"
          itemDescription = "Au piment d'Espelette et à la truffe noire"
          itemPrice = "23€"
          break
        default:
           break 
      }
      break
    case "Lanoteenchantee":
      switch (Number(id)) {
        case 1:
          itemTitle = "Ravioles de foie gras"
          itemDescription = "Accompagnées de leur crème à la truffe"
          itemPrice = "25€"
          break
        case 2:
          itemTitle = "Caviar osciètre"
          itemDescription = "Sur blini à la farine de blé noir"
          itemPrice = "35€"
          break
        case 3:
          itemTitle = "Homard et espuma de..."
          itemDescription = "Marinés aux zestes d'orange"
          itemPrice = "20€"
          break
        case 4:
          itemTitle = "Foie gras de canard cuit entier"
          itemDescription = "Confiture de figue et pain toasté"
          itemPrice = "35€"
          break
        case 5:
          itemTitle = "Noix de coquilles Saint-Jacques"
          itemDescription = "Sur lit de purée de céleri-rave"
          itemPrice = "40€"
          break
        case 6:
          itemTitle = "Langoustine poêlée"
          itemDescription = "Et purée de patate douce"
          itemPrice = "35€"
          break
        case 7:
          itemTitle = "Mijoté de queue de boeuf"
          itemDescription = "Et riz sauvage aux zestes de citron"
          itemPrice = "44€"
          break
        case 8:
          itemTitle = "Macaron noisette et chocolat"
          itemDescription = "Glace au caramel brun et sel de Guérande"
          itemPrice = "18€"
          break
        case 9:
          itemTitle = "Baba au rhum revisité"
          itemDescription = "Avec son coulis de citron"
          itemPrice = "22€"
          break
        case 10:
          itemTitle = "Tarte au citron meringuée"
          itemDescription = "Déstructurée"
          itemPrice = "23€"
          break
        default:
        break
      }
      break
    case "Alafrancaise":
      switch (Number(id)) {
        case 1:
          itemTitle = "Tartare de poulpe acidulé"
          itemDescription = "Aux zestes d'orange"
          itemPrice = "25€"
          break
        case 2:
          itemTitle = "Velouté de légumes d'antan"
          itemDescription = "Carotte, panais, topinambour"
          itemPrice = "35€"
          break
        case 3:
          itemTitle = "Soupe à l'oignon"
          itemDescription = "Revisitée"
          itemPrice = "20€"
          break
        case 4:
          itemTitle = "Coquilles Saint-Jacques"
          itemDescription = "Accompagnées d'une purée de panais"
          itemPrice = "40€"
          break
        case 5:
          itemTitle = "Magret de canard"
          itemDescription = "Et parmentier de pommes de terre"
          itemPrice = "35€"
          break
        case 6:
          itemTitle = "Pigeonneau d'Ille-et-Vilaine"
          itemDescription = "Sur son lit de gnocchis aux légumes"
          itemPrice = "44€"
          break
        case 7:
          itemTitle = "Pétales de violettes glacés"
          itemDescription = "Et purée de noisettes"
          itemPrice = "18€"
          break
        case 8:
          itemTitle = "Fondant au chocolat"
          itemDescription = "Revisité"
          itemPrice = "22€"
          break
        case 9:
          itemTitle = "Millefeuille croustillant"
          itemDescription = "Myrtilles et pâte d'amande"
          itemPrice = "23€"
          break
        default:
           break 
      }
      break
    case "Ledelicedessens":
      switch (Number(id)) {
        case 1:
          itemTitle = "Tartare de thon"
          itemDescription = "Assaisonné au yuzu"
          itemPrice = "25€"
          break
        case 2:
          itemTitle = "Bouchée de homard croustillant"
          itemDescription = "Et sa farandole de petits légumes"
          itemPrice = "35€"
          break
        case 3:
          itemTitle = "Velouté de cèpes"
          itemDescription = "Aux truffes"
          itemPrice = "20€"
          break
        case 4:
          itemTitle = "Poulet rôti aux herbes de Provence"
          itemDescription = "Et sa crème de truffes"
          itemPrice = "40€"
          break
        case 5:
          itemTitle = "Langoustine rotie"
          itemDescription = "Et ses légumes de saison"
          itemPrice = "35€"
          break
        case 6:
          itemTitle = "Côte de boeuf Angus"
          itemDescription = "Avec sa purée de panais"
          itemPrice = "44€"
          break
        case 7:
          itemTitle = "Farandole de desserts"
          itemDescription = "Du chef"
          itemPrice = "18€"
          break
        case 8:
          itemTitle = "Crème brûlée"
          itemDescription = "Revisitée"
          itemPrice = "22€"
          break
        case 9:
          itemTitle = "Tiramisu"
          itemDescription = "A la noisette"
          itemPrice = "23€"
          break
        default:
           break 
      }
      break
    default:
      break
  }

  return (
    <>
      <div class={`ListItem ListItem-${id}`}>
        <input type="checkbox" id={`C${id}`} />
        <label for={`C${id}`} id={`Ci${id}`}>
          <div class="DescriptionText">
            <h2>{itemTitle}</h2>
            <p>{itemDescription}</p>
          </div>
          <div class="CheckDiv">
            <div class="DescriptionPrice">
              <p>{itemPrice}</p>
            </div>
            <div class="CheckIcon">
              <FontAwesomeIcon icon={faCircleCheck} aria-hidden="true" />
            </div>
          </div>
        </label>
      </div>
    </>
  )
}

export default ListItem
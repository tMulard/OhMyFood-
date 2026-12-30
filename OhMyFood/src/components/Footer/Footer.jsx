import './Footer.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUtensils, faHandshake } from '@fortawesome/free-solid-svg-icons';

function Footer() {
  

  return (
    <footer>
      <div class="footerTitle">
          <h2>OhMyFood</h2>
        </div>
        <div class="footerLinks">
            <div class="proposeRestaurant">
                <div class="divLink">
                    <FontAwesomeIcon icon={faUtensils} aria-hidden="true" />
                    <a href="#">Proposer un restaurant</a>
                </div>
            </div>
            <div class="becomePartner">
                <div class="divLink">
                    <FontAwesomeIcon icon={faHandshake} aria-hidden="true" />
                    <a href="#">Devenir partenaire</a>
                </div>
            </div>
            <a href="#">Mentions Légales</a>
            <a href="mailto:email@ohmyfood.com">Contact</a>
        </div>
    </footer>
  )
}

export default Footer

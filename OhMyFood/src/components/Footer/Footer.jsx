
import './Footer.css'

function Footer() {
  

  return (
    <footer>
      <div class="footerTitle">
          <h2>ohmyfood</h2>
        </div>
        <div class="footerLinks">
            <div class="proposeRestaurant">
                <div class="divLink">
                    <i class="fa fa-utensils" alt="propose"></i>
                    <a href="#">Proposer un restaurant</a>
                </div>
            </div>
            <div class="becomePartner">
                <div class="divLink">
                    <i class="fa fa-handshake" alt="partner"></i>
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

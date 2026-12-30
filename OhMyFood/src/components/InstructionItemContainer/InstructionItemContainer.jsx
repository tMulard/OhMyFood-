
import './InstructionItemContainer.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faListUl,
  faMobileScreenButton,
  faStore,
} from '@fortawesome/free-solid-svg-icons'

function InstructionItemContainer({id}) {
  let instructionIcon, instructionTitle

  switch (Number(id)) {
    case 1:
        instructionIcon = faMobileScreenButton
      instructionTitle = 'Choisissez un restaurant'
      break
    case 2:
      instructionIcon = faListUl
      instructionTitle = 'Composez votre menu'
      break
    case 3:
      instructionIcon = faStore
      instructionTitle = 'Dégustez au restaurant'
      break
    default:
        instructionIcon = faMobileScreenButton
      instructionTitle = 'Choisissez un restaurant'
  }

  return (
    <>
      <div className="InstructionItemContainer">
        <div className="InstructionNumber" id={`In${id}`}>
          <span>{id}</span>
        </div>
        <div className="Instructions" id="PickRestaurant">
          <FontAwesomeIcon icon={instructionIcon} aria-hidden="true" />
          <h3>{instructionTitle}</h3>
        </div>
      </div>
    </>
  )
}

export default InstructionItemContainer
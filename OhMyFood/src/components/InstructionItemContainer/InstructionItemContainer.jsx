
import './InstructionItemContainer.css'

function InstructionItemContainer({id}) {
  let instructionIcon, instructionTitle

  switch (Number(id)) {
    case 1:
        instructionIcon = 'fa fa-mobile'
      instructionTitle = 'Choisissez un restaurant'
      break
    case 2:
      instructionIcon = 'fa fa-list-ul'
      instructionTitle = 'Composez votre menu'
      break
    case 3:
      instructionIcon = 'fa fa-store'
      instructionTitle = 'Dégustez au restaurant'
      break
    default:
        instructionIcon = 'fa fa-mobile'
      instructionTitle = 'Choisissez un restaurant'
  }

  return (
    <>
      <div className="InstructionItemContainer">
        <div className="InstructionNumber" id={`In${id}`}>
          <span>{id}</span>
        </div>
        <div className="Instructions" id="PickRestaurant">
          <i className={instructionIcon}></i>
          <h3>{instructionTitle}</h3>
        </div>
      </div>
    </>
  )
}

export default InstructionItemContainer
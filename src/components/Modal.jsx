import { createPortal } from "react-dom"

export const Modal = (props) => {
  
  const { children, handleCloseModal } = props;
  
  return createPortal(
    <div className="modal-container">
        <button onClick={handleCloseModal} className="modal-underlay"></button>
        <div className="modal-content">
          { children }
        </div>
    </div>, document.body
  )
}

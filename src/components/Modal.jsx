import { useEffect, useId, useRef } from 'react';
import Button from './Button';
import './Modal.css';

function Modal({ isOpen, onClose, title, children }) {
  const dialogRef = useRef(null);
  const idBase = useId();
  const titleId = `${idBase}-title`;
  const bodyId = `${idBase}-body`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function handleDialogClick(e) {
    if (e.target === e.currentTarget) {
      dialogRef.current.close();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby={titleId}
      aria-describedby={bodyId}
      onClose={onClose}
      onClick={handleDialogClick}
    >
      <div className="modal__content">
        <div className="modal__header">
          <h2 className="modal__title" id={titleId}>
            {title}
          </h2>
          <Button
            variant="secondary"
            className="modal__close"
            onClick={() => dialogRef.current.close()}
          >
            Close
          </Button>
        </div>
        <div className="modal__body" id={bodyId}>
          {children}
        </div>
      </div>
    </dialog>
  );
}

export default Modal;

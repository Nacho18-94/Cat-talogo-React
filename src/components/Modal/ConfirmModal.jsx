import React from 'react'
import './ConfirmModal.css'

const ConfirmModal = ({ open, message, onConfirm, onCancel }) => {
  if (!open) return null

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-content">
        <p>{message}</p>
        <div className="modal-actions">
          <button onClick={onConfirm} className="confirm-btn">Confirmar</button>
          <button onClick={onCancel} className="cancel-btn">Cancelar</button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal

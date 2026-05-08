import React from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ModalShell({ title, children, onClose, closeLabel }) {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-panel"
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.98, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 180, damping: 20 }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-soc-green/20 p-5">
          <h2 className="text-lg font-bold text-soc-green">{title}</h2>
          <button className="icon-button" onClick={onClose} aria-label={closeLabel}>
            <X size={18} />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto p-5">{children}</div>
        <div className="border-t border-soc-green/20 p-5">
          <button className="primary-button" onClick={onClose}>
            {closeLabel}
          </button>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

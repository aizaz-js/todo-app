import type { JSX, ReactNode } from 'react';
import { useEffect } from 'react';

import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Modal — reusable dialog component.
 *
 * Lives in components/common because it's used on multiple pages.
 * Uses React Portal to render outside the normal DOM tree (directly in body),
 * which prevents z-index and overflow issues.
 */
const Modal = ({ isOpen, onClose, title, children, footer }: ModalProps): JSX.Element | null => {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div className='fixed inset-0 z-50 flex items-center justify-center'>
      {/* Backdrop */}
      <div
        className='absolute inset-0 bg-black/50 backdrop-blur-sm'
        onClick={e => {
          e.stopPropagation();
          onClose();
        }}
      />

      {/* Modal panel */}
      <div
        className='relative z-10 w-full max-w-md mx-4 bg-white rounded-2xl shadow-xl border border-slate-200'
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className='flex items-center justify-between px-6 py-4 border-b border-slate-200'>
          <h2 className='text-lg font-semibold text-slate-800'>{title}</h2>
          <button
            onClick={onClose}
            className='text-slate-400 hover:text-slate-600 transition-colors text-xl leading-none'
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className='px-6 py-5'>{children}</div>

        {/* Footer */}
        {footer && <div className='flex justify-end gap-2 px-6 py-4 border-t border-slate-200'>{footer}</div>}
      </div>
    </div>,
    document.body
  );
};

export default Modal;

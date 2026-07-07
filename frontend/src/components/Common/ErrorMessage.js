import React from 'react';
import { AiOutlineCloseCircle } from 'react-icons/ai';

const ErrorMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center justify-between">
      <div className="flex items-center gap-2">
        <AiOutlineCloseCircle className="text-red-500" />
        <span>{message}</span>
      </div>
      {onClose && (
        <button onClick={onClose} className="text-red-500 hover:text-red-700 text-xl">
          ×
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
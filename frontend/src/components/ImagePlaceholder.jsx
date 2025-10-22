import React from 'react';

const ImagePlaceholder = ({ title, className = "" }) => {
  return (
    <div className={`bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center ${className}`}>
      <div className="text-center text-gray-500">
        <div className="w-16 h-16 bg-gray-400 rounded-lg mx-auto mb-2 flex items-center justify-center">
          <span className="text-white font-bold text-lg">📷</span>
        </div>
        <p className="text-sm font-medium">{title}</p>
      </div>
    </div>
  );
};

export default ImagePlaceholder;

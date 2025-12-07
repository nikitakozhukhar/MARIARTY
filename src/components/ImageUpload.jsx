import React, { useRef } from 'react';
import { Upload, X } from 'lucide-react';

const ImageUpload = ({ currentImage, onImageUpload }) => {
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
    }
  };

  const handleRemoveImage = () => {
    onImageUpload(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="image-upload">
      {currentImage ? (
        <div className="image-preview">
          <img 
            src={URL.createObjectURL(currentImage)} 
            alt="Preview" 
            className="preview-image"
          />
          <button 
            onClick={handleRemoveImage}
            className="btn-remove-image"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <div 
          className="upload-area"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload size={20} />
          <span>Загрузить</span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            style={{ display: 'none' }}
          />
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
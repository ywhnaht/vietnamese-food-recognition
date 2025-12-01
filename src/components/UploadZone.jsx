import React, { useState } from 'react';

const UploadZone = ({ onImageSelect, isLoading }) => {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
      onImageSelect(file);
    }
  };

  return (
    <div className="w-full">
      {!preview ? (
        <form
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className="relative"
        >
          <input
            type="file"
            id="image-upload"
            accept="image/*"
            onChange={handleChange}
            className="hidden"
          />
          <label
            htmlFor="image-upload"
            className={`
              relative flex flex-col items-center justify-center
              w-full min-h-[400px]
              border-3 border-dashed rounded-3xl
              cursor-pointer
              transition-all duration-300
              overflow-hidden
              ${dragActive 
                ? 'border-jade-400 bg-jade-50/50 scale-[1.01]' 
                : 'border-wood-300 hover:border-jade-300 hover:bg-jade-50/30'
              }
            `}
          >
            {/* Subtle bamboo pattern background */}
            <div className="absolute inset-0 opacity-[0.02] bg-pattern"></div>

            {/* Floating decorative elements */}
            <div className="absolute top-10 left-10 w-24 h-24 bg-jade-200 rounded-full blur-3xl opacity-20 animate-float"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-wood-300 rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>

            <div className="relative flex flex-col items-center justify-center pt-8 pb-8 z-10 px-6">
              {/* Upload Icon */}
              <div className={`
                w-28 h-28 mb-8 rounded-3xl flex items-center justify-center
                transition-all duration-300 shadow-soft
                ${dragActive 
                  ? 'bg-jade-500 scale-110' 
                  : 'bg-gradient-to-br from-jade-300 to-jade-500'
                }
              `}>
                <svg 
                  className="w-14 h-14 text-white"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" 
                  />
                </svg>
              </div>
              
              <div className="text-center space-y-3 max-w-md">
                <p className="text-xl md:text-2xl font-bold text-jade-800">
                  Tải lên hình ảnh món ăn
                </p>
                <p className="text-jade-600/70 text-sm md:text-base leading-relaxed">
                  Kéo thả ảnh vào đây hoặc nhấn để chọn từ thiết bị
                </p>
                <div className="flex items-center justify-center gap-2 pt-2">
                  <span className="px-3 py-1 bg-jade-100 text-jade-700 rounded-full text-xs font-medium">
                    PNG
                  </span>
                  <span className="px-3 py-1 bg-jade-100 text-jade-700 rounded-full text-xs font-medium">
                    JPG
                  </span>
                  <span className="px-3 py-1 bg-jade-100 text-jade-700 rounded-full text-xs font-medium">
                    JPEG
                  </span>
                </div>
              </div>

              <div className="mt-8 px-8 py-4 bg-gradient-to-r from-jade-500 to-jade-600 text-white rounded-2xl font-semibold hover:shadow-soft-lg transition-all duration-300 hover:scale-105">
                Chọn ảnh từ máy
              </div>
            </div>
          </label>
        </form>
      ) : (
        <div className="relative animate-scaleIn">
          <div className="relative rounded-3xl overflow-hidden shadow-soft-lg bg-white p-3 border border-wood-200">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-auto max-h-[500px] object-contain bg-cream-50"
              />
              {isLoading && (
                <div className="absolute inset-0 bg-gradient-to-br from-jade-500/95 to-jade-600/95 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center">
                    <div className="relative inline-block mb-6">
                      <div className="w-24 h-24 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <svg className="w-10 h-10 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-white font-bold text-2xl mb-2">Đang nhận diện...</p>
                    <p className="text-white/90 text-sm">Vui lòng chờ trong giây lát</p>
                  </div>
                </div>
              )}
            </div>
          </div>
          {!isLoading && (
            <button
              onClick={() => {
                setPreview(null);
                document.getElementById('image-upload').value = '';
              }}
              className="absolute -top-4 -right-4 bg-wood-500 hover:bg-wood-600 text-white rounded-full p-3 transition-all duration-300 shadow-soft-lg hover:shadow-soft hover:scale-110"
              title="Xóa ảnh"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default UploadZone;

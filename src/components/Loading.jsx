import React from 'react';

const Loading = () => {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-leaf-50 via-white to-mango-50 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-6">
          {/* Mango Icon Animation */}
          <div className="absolute inset-0 flex items-center justify-center animate-float">
            <span className="text-7xl">🥭</span>
          </div>
          {/* Spinning Ring */}
          <div className="absolute inset-0 border-4 border-mango-200 border-t-mango-500 rounded-full animate-spin"></div>
        </div>
        <p className="text-leaf-700 font-semibold text-lg animate-pulse">
          Đang tải dữ liệu...
        </p>
      </div>
    </div>
  );
};

export default Loading;

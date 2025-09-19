import React from 'react'

const Loading = () => {
  return (
     <div className="fixed inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm z-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-14 h-14 border-4 border-gray-300 border-t-custom-green rounded-full animate-spin"></div>
        <p className="text-gray-700 text-lg font-medium animate-pulse">
          Loading, please wait...
        </p>
      </div>
    </div>
  )
}

export default Loading
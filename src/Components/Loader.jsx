import React from "react";
import { FiLoader } from "react-icons/fi";
const Loader = () => {
  return (
    <div className="flex items-center gap-2 text-blue-700">
        <FiLoader className="animate-spin"/> 
        <span>Loading Users...</span>
    </div>
  )
};

export default Loader;

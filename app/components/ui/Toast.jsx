"use client";
import { useState, useEffect } from "react";
import Icon from "./Icon";

const Toast = ({ id, title, message, type = "info", duration = 5000, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    setIsVisible(true);
    
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev <= 0) {
          clearInterval(progressInterval);
          handleClose();
          return 0;
        }
        return prev - (100 / (duration / 100));
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, [duration]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => onClose(id), 300);
  };

  const getStyles = () => {
    switch (type) {
      case "success":
        return {
          bg: "bg-gradient-to-r from-emerald-500 to-green-500",
          icon: "heroicons:check-circle-solid",
          progress: "bg-emerald-300"
        };
      case "error":
        return {
          bg: "bg-gradient-to-r from-red-500 to-rose-500",
          icon: "heroicons:x-circle-solid",
          progress: "bg-red-300"
        };
      case "warning":
        return {
          bg: "bg-gradient-to-r from-amber-500 to-orange-500",
          icon: "heroicons:exclamation-triangle-solid",
          progress: "bg-amber-300"
        };
      default:
        return {
          bg: "bg-gradient-to-r from-blue-500 to-indigo-500",
          icon: "heroicons:information-circle-solid",
          progress: "bg-blue-300"
        };
    }
  };

  const styles = getStyles();

  return (
    <div
      className={`
        fixed top-6 left-1/2 transform -translate-x-1/2 z-50 
        w-96 rounded-xl transition-all duration-300 ease-out overflow-hidden
        ${styles.bg}
        ${isVisible ? "translate-y-0 opacity-100 scale-100" : "-translate-y-full opacity-0 scale-95"}
      `}
    >
      <div className="relative">
        <div className="p-4 flex items-start gap-3">
          <Icon name={styles.icon} size={20} className="text-white flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
           {title && <h4 className="font-semibold text-white text-base leading-tight">{title}</h4>}
            <p className="text-white text-sm mt-1  leading-relaxed">{message}</p>
          </div>
          <button
            onClick={handleClose}
            className="hover:bg-white group hover:bg-opacity-20 rounded-md p-1 transition-all flex-shrink-0 mt-0.5"
          >
            <Icon name="heroicons:x-mark-solid" size={16} className="text-white group-hover:text-black" />
          </button>
        </div>
        
        <div className="absolute bottom-0 left-0 h-1 bg-white bg-opacity-20 w-full">
          <div 
            className={`h-full ${styles.progress} transition-all duration-100 ease-linear`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default Toast;
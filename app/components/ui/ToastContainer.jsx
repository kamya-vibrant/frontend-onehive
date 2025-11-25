"use client";
import { useState } from "react";
import Toast from "./Toast";

let toastContainer = null;

export const showToast = ({ title, message, type = "info", duration = 5000 }) => {
  if (toastContainer) {
    toastContainer.addToast({ title, message, type, duration });
  }
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = ({ title, message, type = "info", duration = 5000 }) => {
    const id = Date.now() + Math.random();
    const newToast = { id, title, message, type, duration };
    setToasts(prev => [...prev, newToast]);
    return id;
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  toastContainer = { addToast };

  return (
    <>
      {children}
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          {...toast}
          onClose={removeToast}
        />
      ))}
    </>
  );
};
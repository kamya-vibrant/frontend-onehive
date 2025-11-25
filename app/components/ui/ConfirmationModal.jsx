"use client";
import React from "react";
import Card from "./Card";
import Button from "./Button";
import Icon from "./Icon";

export default function ConfirmationModal({
  isOpen = false,
  onConfirm = () => {},
  onCancel = () => {},
  icon = "icon-park-outline:check-correct", // fallback icon
  iconClassName = "",
  title = "Title here",
  description = ""  ,
  confirmText = "Allow",
  cancelText = "Cancel",
  iconSize = 60,
  showClose = false,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
    >
      <Card
        className="p-8 min-w-[420px] max-w-[500px] shadow-xl flex flex-col items-center text-center relative"
      >
        {/* Optional Close Button */}
        {showClose && (
          <button
            onClick={onCancel}
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        )}

        {/* Icon */}
        <Icon
          name={icon}
          size={iconSize}
          className={`mb-4 text-gray-600 ${iconClassName}`}
        />

        {/* Title */}
        <h2 className="text-[22px] font-semibold text-[#374151] mb-2 leading-tight">
          {title}
        </h2>

        {/* Description */}
        {description && (
          <p className="text-gray-500 text-[15px] leading-relaxed mb-6 px-6 leading-tight">
            {description}
          </p>
        )}

        {/* Buttons */}
        <div className="flex gap-4 mt-2">
          {/* Confirm Button */}
          <Button onClick={onConfirm} title={confirmText} />
          {/* Cancel Button */}
          <Button onClick={onCancel} title={cancelText} type="orange" />
        </div>
      </Card>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}

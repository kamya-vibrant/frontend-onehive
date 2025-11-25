"use client";
import React from "react";
import Card from "./Card";
import Button from "./Button";

export default function DialogModal({
  isOpen = false,
  onSave = () => {},
  onCancel = () => {},
  title = "Dialog Title",
  children,
  saveText = "Save",
  cancelText = "Cancel",
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
    >
      <Card className="p-4 min-w-[500px] bg-white shadow-xl flex flex-col relative">
        {/* Title */}
        <div className="px-6 py-4">
          <h2 className="text-xl font-semibold text-[#2E7D32]">{title}</h2>
        </div>

        {/* Horizontal Line */}
        <hr className="border-gray-200" />

        {/* Content */}
        <div className="px-6 py-4 flex-1">{children}</div>

        {/* Buttons */}
        <div className="px-6 py-4 flex gap-3">
          <Button type="blue" onClick={onSave} title={saveText} />
          <Button type="orange" onClick={onCancel} title={cancelText} />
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

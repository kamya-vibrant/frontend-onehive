"use client";
import React, { useState, useRef } from "react";
import Icon from "./Icon";
import Button from "./Button";

const UploadDialog = ({
  isOpen = false,
  onClose,
  onConfirm,
  title = "Upload Photo",
  multiple = false,
  fileType = "image",
  acceptedFormats,
  maxSize = "5MB"
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const fileInputRef = useRef(null);

  const getAcceptAttribute = () => {
    switch (fileType) {
      case "image":
        return "image/*";
      case "file":
        return ".pdf,.doc,.docx,.txt,.xls,.xlsx,.ppt,.pptx,.zip,.rar";
      case "document":
        return ".pdf,.doc,.docx,.txt";
      case "video":
        return "video/*";
      case "audio":
        return "audio/*";
      default:
        return "*/*";
    }
  };

  const getIcon = () => {
    switch (fileType) {
      case "image":
        return "heroicons:photo-solid";
      case "file":
        return "heroicons:document-solid";
      case "document":
        return "heroicons:document-solid";
      case "video":
        return "heroicons:video-camera-solid";
      case "audio":
        return "heroicons:musical-note-solid";
      default:
        return "heroicons:document-solid";
    }
  };

  const getDefaultFormats = () => {
    switch (fileType) {
      case "image":
        return "PNG, JPG, JPEG, WEBP";
      case "file":
        return "PDF, DOC, DOCX, TXT, XLS, XLSX, PPT, PPTX, ZIP, RAR";
      case "document":
        return "PDF, DOC, DOCX, TXT";
      case "video":
        return "MP4, AVI, MOV, WMV";
      case "audio":
        return "MP3, WAV, AAC, OGG";
      default:
        return "All file types";
    }
  };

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
    
    const files = Array.from(e.dataTransfer.files);
    setSelectedFiles(multiple ? files : [files[0]]);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(multiple ? files : [files[0]]);
  };

  const handleBrowse = () => {
    fileInputRef.current?.click();
  };

  const handleConfirm = () => {
    onConfirm(selectedFiles);
    setSelectedFiles([]);
    onClose();
  };

  const handleCancel = () => {
    setSelectedFiles([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-96 min-w-lg mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
          <button
            onClick={handleCancel}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <Icon name="heroicons:x-mark-solid" size={20} />
          </button>
        </div>

        <div
          className={`
            border-2 border-dashed rounded-xl p-8 text-center transition-all bg-green-100
            ${dragActive ? "border-blue-400 bg-blue-50" : "border-gray-300 bg-gray-50"}
            ${selectedFiles.length > 0 ? "border-green-400 bg-green-50" : ""}
          `}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center gap-4">
            <div className={`w-16 h-16 rounded-lg flex items-center justify-center bg-green-100`}>
              <Icon 
                name={getIcon()} 
                size={40} 
                className={"text-green-600"} 
              />
            </div>
            
            {selectedFiles.length > 0 ? (
              <div>
                <p className="text-green-600 font-medium">
                  {selectedFiles.length} file{selectedFiles.length > 1 ? 's' : ''} selected
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {selectedFiles.map(f => f.name).join(', ')}
                </p>
              </div>
            ) : (
              <div>
                <p className="text-gray-600 font-medium">
                  Drop your {fileType} here, or{" "}
                  <button
                    onClick={handleBrowse}
                    className="text-blue-600 hover:text-blue-700 underline"
                  >
                    browse
                  </button>
                </p>
                <p className="text-sm text-gray-400 mt-2">
                  Supports: {acceptedFormats || getDefaultFormats()}
                </p>
                <p className="text-xs text-gray-400">
                  Max size: {maxSize}
                </p>
              </div>
            )}
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple={multiple}
          accept={getAcceptAttribute()}
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="flex gap-3 mt-6">
          <Button
            title="Confirm"
            type="blue"
            onClick={handleConfirm}
            disabled={selectedFiles.length === 0}
            className=""
          />
          <Button
            title="Cancel"
            type="orange"
            onClick={handleCancel}
            className=""
          />
        </div>
      </div>
    </div>
  );
};

export default UploadDialog;
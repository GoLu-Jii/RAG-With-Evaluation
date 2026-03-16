import { useState, useRef } from 'react';
import type { DragEvent } from 'react';
import { uploadDocument } from '../services/api';
import type { UploadResponse } from '../services/api';
import { FiUpload, FiCheckCircle, FiXCircle } from 'react-icons/fi';

export default function DocumentUpload() {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<UploadResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      await handleFileUpload(files[0]);
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = async (file: File) => {
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setError('Only PDF files are allowed');
      setUploadResult(null);
      return;
    }

    setIsUploading(true);
    setError(null);
    setUploadResult(null);

    try {
      const result = await uploadDocument(file);
      setUploadResult(result);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
      setUploadResult(null);
    } finally {
      setIsUploading(false);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const resetUpload = () => {
    setUploadResult(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="document-upload">
      <h2>Upload Document</h2>
      
      {!uploadResult && (
        <div
          className={`upload-area ${isDragging ? 'dragging' : ''} ${isUploading ? 'uploading' : ''}`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={handleClick}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            onChange={handleFileSelect}
            style={{ display: 'none' }}
            disabled={isUploading}
          />
          
          {isUploading ? (
            <div className="upload-status">
              <div className="spinner"></div>
              <p>Uploading and processing document...</p>
            </div>
          ) : (
            <div className="upload-prompt">
              <FiUpload size={48} />
              <p>Drag and drop a PDF file here, or click to select</p>
              <p className="hint">Only PDF files are supported</p>
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="error-message">
          <FiXCircle />
          <span>{error}</span>
        </div>
      )}

      {uploadResult && (
        <div className="upload-success">
          <FiCheckCircle />
          <div className="success-details">
            <p><strong>Document uploaded successfully!</strong></p>
            <p>Document ID: <code>{uploadResult.doc_id}</code></p>
            <p>Chunks indexed: {uploadResult.chunks_indexed}</p>
          </div>
          <button onClick={resetUpload} className="reset-button">
            Upload Another Document
          </button>
        </div>
      )}
    </div>
  );
}

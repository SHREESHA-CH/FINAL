import { useState, useRef } from 'react'
import './UploadPanel.css'

function UploadPanel({ onFileUpload }) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      if (isValidFileType(file)) {
        setSelectedFile(file)
      } else {
        alert('Please upload a PDF, PPT, Excel, or Audio file.')
      }
    }
  }

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file && isValidFileType(file)) {
      setSelectedFile(file)
    } else {
      alert('Please upload a PDF, PPT, Excel, or Audio file.')
    }
  }

  const isValidFileType = (file) => {
    const validTypes = [
      'application/pdf',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'audio/mpeg',
      'audio/wav',
      'audio/mp3'
    ]
    return validTypes.includes(file.type) || file.name.match(/\.(pdf|ppt|pptx|xls|xlsx|mp3|wav|m4a)$/i)
  }

  const handleSubmit = () => {
    if (selectedFile) {
      onFileUpload(selectedFile)
    }
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  const getFileIcon = (file) => {
    if (!file) return '📄'
    
    if (file.type.includes('pdf')) return '📄'
    if (file.type.includes('presentation') || file.name.match(/\.(ppt|pptx)$/i)) return '📊'
    if (file.type.includes('sheet') || file.name.match(/\.(xls|xlsx)$/i)) return '📈'
    if (file.type.includes('audio') || file.name.match(/\.(mp3|wav|m4a)$/i)) return '🎵'
    return '📄'
  }

  return (
    <div className="upload-panel">
      <div className="upload-header">
        <h2>Upload Your Content</h2>
        <p>Drag & drop your files or click to browse</p>
      </div>

      <div 
        className={`upload-area ${isDragOver ? 'drag-over' : ''} ${selectedFile ? 'has-file' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={openFileDialog}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.ppt,.pptx,.xls,.xlsx,.mp3,.wav,.m4a"
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />

        {!selectedFile ? (
          <div className="upload-placeholder">
            <div className="upload-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7,10 12,15 17,10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
            </div>
            <h3>Drop your files here</h3>
            <p>Supports PDF, PPT, Excel, and Audio files</p>
            <div className="supported-formats">
              <span>📄 PDF</span>
              <span>📊 PPT</span>
              <span>📈 Excel</span>
              <span>🎵 Audio</span>
            </div>
          </div>
        ) : (
          <div className="file-selected">
            <div className="file-icon">{getFileIcon(selectedFile)}</div>
            <div className="file-info">
              <h4>{selectedFile.name}</h4>
              <p>{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            <button 
              className="remove-file"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedFile(null)
              }}
            >
              ✕
            </button>
          </div>
        )}
      </div>

      <div className="upload-actions">
        <button 
          className={`submit-btn ${selectedFile ? 'active' : ''}`}
          onClick={handleSubmit}
          disabled={!selectedFile}
        >
          <span>Submit & Preview</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14m-7-7 7 7-7 7"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

export default UploadPanel
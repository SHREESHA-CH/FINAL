import './PreviewPanel.css'

function PreviewPanel({ file, onBackToUpload }) {
  const getFileIcon = (file) => {
    if (file.type.includes('pdf')) return '📄'
    if (file.type.includes('presentation') || file.name.match(/\.(ppt|pptx)$/i)) return '📊'
    if (file.type.includes('sheet') || file.name.match(/\.(xls|xlsx)$/i)) return '📈'
    if (file.type.includes('audio') || file.name.match(/\.(mp3|wav|m4a)$/i)) return '🎵'
    return '📄'
  }

  const getFileType = (file) => {
    if (file.type.includes('pdf')) return 'PDF Document'
    if (file.type.includes('presentation') || file.name.match(/\.(ppt|pptx)$/i)) return 'PowerPoint Presentation'
    if (file.type.includes('sheet') || file.name.match(/\.(xls|xlsx)$/i)) return 'Excel Spreadsheet'
    if (file.type.includes('audio') || file.name.match(/\.(mp3|wav|m4a)$/i)) return 'Audio File'
    return 'Document'
  }

  const renderPreviewContent = () => {
    if (file.type.includes('pdf')) {
      return (
        <div className="preview-content">
          <div className="document-preview">
            <div className="document-pages">
              <div className="page-preview">
                <div className="page-header"></div>
                <div className="page-lines">
                  <div className="line"></div>
                  <div className="line"></div>
                  <div className="line short"></div>
                  <div className="line"></div>
                  <div className="line short"></div>
                  <div className="line"></div>
                </div>
              </div>
            </div>
            <p className="preview-note">PDF content is being analyzed...</p>
          </div>
        </div>
      )
    }

    if (file.type.includes('presentation') || file.name.match(/\.(ppt|pptx)$/i)) {
      return (
        <div className="preview-content">
          <div className="presentation-preview">
            <div className="slide-preview">
              <div className="slide-title"></div>
              <div className="slide-content">
                <div className="content-block"></div>
                <div className="content-block small"></div>
              </div>
            </div>
            <p className="preview-note">Presentation slides are being processed...</p>
          </div>
        </div>
      )
    }

    if (file.type.includes('sheet') || file.name.match(/\.(xls|xlsx)$/i)) {
      return (
        <div className="preview-content">
          <div className="spreadsheet-preview">
            <div className="sheet-grid">
              <div className="grid-header">
                <div className="cell header">A</div>
                <div className="cell header">B</div>
                <div className="cell header">C</div>
              </div>
              <div className="grid-row">
                <div className="cell">Data</div>
                <div className="cell">123</div>
                <div className="cell">456</div>
              </div>
              <div className="grid-row">
                <div className="cell">Info</div>
                <div className="cell">789</div>
                <div className="cell">012</div>
              </div>
            </div>
            <p className="preview-note">Spreadsheet data is being analyzed...</p>
          </div>
        </div>
      )
    }

    if (file.type.includes('audio') || file.name.match(/\.(mp3|wav|m4a)$/i)) {
      return (
        <div className="preview-content">
          <div className="audio-preview">
            <div className="audio-visualizer">
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
            </div>
            <div className="audio-controls">
              <button className="play-btn">▶️</button>
              <div className="progress-bar">
                <div className="progress"></div>
              </div>
              <span className="duration">0:00 / 3:45</span>
            </div>
            <p className="preview-note">Audio content is being transcribed...</p>
          </div>
        </div>
      )
    }

    return (
      <div className="preview-content">
        <div className="generic-preview">
          <p>File preview not available</p>
        </div>
      </div>
    )
  }

  return (
    <div className="preview-panel">
      <div className="preview-header">
        <button className="back-btn" onClick={onBackToUpload}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5m7-7-7 7 7 7"/>
          </svg>
          Back to Upload
        </button>
        <h2>Content Preview</h2>
      </div>

      <div className="file-info-card">
        <div className="file-icon-large">{getFileIcon(file)}</div>
        <div className="file-details">
          <h3>{file.name}</h3>
          <p className="file-type">{getFileType(file)}</p>
          <p className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
        </div>
        <div className="status-badge">
          <span className="status-dot"></span>
          Processing
        </div>
      </div>

      {renderPreviewContent()}

      <div className="preview-actions">
        <button className="action-btn secondary">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17,8 12,3 7,8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          Export Template
        </button>
        <button className="action-btn primary">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          Generate Template
        </button>
      </div>
    </div>
  )
}

export default PreviewPanel
// import { useState } from 'react'
// import './App.css'
// import { uploadFiles, sendChat } from './api'

// function App() {
//   const [isPreviewMode, setIsPreviewMode] = useState(false)
//   const [uploadedFile, setUploadedFile] = useState(null)
//   const [jobId, setJobId] = useState(null)
//   const [messages, setMessages] = useState([
//     {
//       id: 1,
//       type: 'assistant',
//       content: 'Hello! I\'m your AI Template Assistant. Upload a file and I\'ll help you generate amazing templates.',
//       timestamp: new Date()
//     }
//   ])
//   const [inputMessage, setInputMessage] = useState('')
//   const [loadingReply, setLoadingReply] = useState(false)

//   // 🔹 Handle File Upload
//   const handleFileUpload = async (file) => {
//     try {
//       const result = await uploadFiles([file])   // backend returns job_id
//       setUploadedFile(file)
//       setIsPreviewMode(true)
//       setJobId(result.job_id)

//       const newMessage = {
//         id: messages.length + 1,
//         type: 'assistant',
//         content: `Great! I can see you've uploaded "${file.name}". What kind of template would you like me to generate from this ${getFileType(file)}?`,
//         timestamp: new Date()
//       }
//       setMessages(prev => [...prev, newMessage])
//     } catch (err) {
//       console.error("Upload failed:", err)
//       alert("Upload failed. Please try again.")
//     }
//   }

//   const getFileType = (file) => {
//     if (file.type.includes('pdf')) return 'PDF document'
//     if (file.type.includes('presentation')) return 'presentation'
//     if (file.type.includes('sheet')) return 'spreadsheet'
//     if (file.type.includes('audio')) return 'audio file'
//     return 'file'
//   }

//   // 🔹 Handle Chat Send
//   const handleSendMessage = async (e) => {
//     e.preventDefault()
//     if (!inputMessage.trim() || !jobId) return

//     const userMessage = {
//       id: messages.length + 1,
//       type: 'user',
//       content: inputMessage,
//       timestamp: new Date()
//     }
//     setMessages(prev => [...prev, userMessage])
//     const query = inputMessage
//     setInputMessage('')
//     setLoadingReply(true)

//     try {
//       const response = await sendChat(jobId, query)
//       const aiMessage = {
//         id: userMessage.id + 1,
//         type: 'assistant',
//         content: response.answer || "I'm still thinking about that...",
//         timestamp: new Date()
//       }
//       setMessages(prev => [...prev, aiMessage])
//     } catch (err) {
//       console.error("Chat error:", err)
//       const errorMessage = {
//         id: userMessage.id + 1,
//         type: 'assistant',
//         content: "⚠️ Sorry, something went wrong with the request.",
//         timestamp: new Date()
//       }
//       setMessages(prev => [...prev, errorMessage])
//     } finally {
//       setLoadingReply(false)
//     }
//   }

//   return (
//     <div className="app">
//       {/* Navbar */}
//       <nav className="navbar">
//         <div className="nav-content">
//           <div className="logo">
//             <div className="logo-icon">⚡</div>
//             <span>TemplateAI</span>
//           </div>
//           <div className="user-avatar">
//             <img src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=2" alt="User" />
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <main className="main-content">
//         <div className="panels-container">
//           {/* Left Panel */}
//           <div className="left-panel">
//             {!isPreviewMode ? (
//               <UploadPanel onFileUpload={handleFileUpload} />
//             ) : (
//               <PreviewPanel file={uploadedFile} onBack={() => setIsPreviewMode(false)} />
//             )}
//           </div>

//           {/* Right Panel */}
//           <div className="right-panel">
//             <ChatPanel 
//               messages={messages}
//               inputMessage={inputMessage}
//               setInputMessage={setInputMessage}
//               onSendMessage={handleSendMessage}
//               loadingReply={loadingReply}
//             />
//           </div>
//         </div>
//       </main>

//       {/* Footer */}
//       <footer className="footer">
//         <p>&copy; 2025 TemplateAI. All rights reserved.</p>
//       </footer>
//     </div>
//   )
// }

// // 🔹 Upload Panel (kept same as before)
// function UploadPanel({ onFileUpload }) {
//   const [isDragOver, setIsDragOver] = useState(false)
//   const [selectedFile, setSelectedFile] = useState(null)

//   const handleDragOver = (e) => {
//     e.preventDefault()
//     setIsDragOver(true)
//   }

//   const handleDragLeave = (e) => {
//     e.preventDefault()
//     setIsDragOver(false)
//   }

//   const handleDrop = (e) => {
//     e.preventDefault()
//     setIsDragOver(false)
//     if (e.dataTransfer.files.length > 0) {
//       setSelectedFile(e.dataTransfer.files[0])
//     }
//   }

//   const handleFileSelect = (e) => {
//     if (e.target.files[0]) {
//       setSelectedFile(e.target.files[0])
//     }
//   }

//   const handleSubmit = () => {
//     if (selectedFile) {
//       onFileUpload(selectedFile)
//     }
//   }

//   return (
//     <div className="upload-panel">
//       <h2>Upload Your Content</h2>
//       <p className="subtitle">Drag & drop your files or click to browse</p>
//       <div 
//         className={`upload-area ${isDragOver ? 'drag-over' : ''} ${selectedFile ? 'has-file' : ''}`}
//         onDragOver={handleDragOver}
//         onDragLeave={handleDragLeave}
//         onDrop={handleDrop}
//         onClick={() => document.getElementById('file-input').click()}
//       >
//         <input
//           id="file-input"
//           type="file"
//           accept=".pdf,.ppt,.pptx,.xls,.xlsx,.mp3,.wav"
//           onChange={handleFileSelect}
//           style={{ display: 'none' }}
//         />

//         {!selectedFile ? (
//           <div className="upload-placeholder">
//             <div className="upload-icon">📁</div>
//             <h3>Drop your files here</h3>
//             <p>Supports PDF, PPT, Excel, and Audio files</p>
//             <div className="file-types">
//               <span>📄 PDF</span>
//               <span>📊 PPT</span>
//               <span>📈 Excel</span>
//               <span>🎵 Audio</span>
//             </div>
//           </div>
//         ) : (
//           <div className="file-selected">
//             <div className="file-icon">📄</div>
//             <div className="file-info">
//               <h4>{selectedFile.name}</h4>
//               <p>{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
//             </div>
//             <button 
//               className="remove-file"
//               onClick={(e) => {
//                 e.stopPropagation()
//                 setSelectedFile(null)
//               }}
//             >
//               ✕
//             </button>
//           </div>
//         )}
//       </div>

//       <button 
//         className={`submit-btn ${selectedFile ? 'active' : ''}`}
//         onClick={handleSubmit}
//         disabled={!selectedFile}
//       >
//         Submit & Preview →
//       </button>
//     </div>
//   )
// }

// // 🔹 Preview Panel (unchanged)
// function PreviewPanel({ file, onBack }) {
//   return (
//     <div className="preview-panel">
//       <button className="back-btn" onClick={onBack}>
//         ← Back to Upload
//       </button>
//       <h2>Content Preview</h2>
//       <div className="file-card">
//         <div className="file-icon-large">📄</div>
//         <div className="file-details">
//           <h3>{file.name}</h3>
//           <p className="file-type">PDF Document</p>
//           <p className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
//         </div>
//         <div className="status-badge">Processing...</div>
//       </div>
//       <div className="preview-content">
//         <div className="preview-placeholder">
//           <p>Analyzing your content...</p>
//         </div>
//       </div>
//       <div className="action-buttons">
//         <button className="btn-secondary">Export Template</button>
//         <button className="btn-primary">Generate Template</button>
//       </div>
//     </div>
//   )
// }

// // 🔹 Chat Panel (with typing loader)
// function ChatPanel({ messages, inputMessage, setInputMessage, onSendMessage, loadingReply }) {
//   const formatTime = (date) =>
//     date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })

//   return (
//     <div className="chat-panel">
//       <div className="chat-header">
//         <div className="assistant-info">
//           <div className="assistant-avatar">🤖</div>
//           <div>
//             <h3>Template Assistant</h3>
//             <p className="status">Online</p>
//           </div>
//         </div>
//       </div>

//       <div className="messages-area">
//         {messages.map((message) => (
//           <div key={message.id} className={`message ${message.type}`}>
//             <div className="message-bubble">
//               <p>{message.content}</p>
//               <span className="message-time">{formatTime(message.timestamp)}</span>
//             </div>
//           </div>
//         ))}
//         {loadingReply && (
//           <div className="message assistant">
//             <div className="message-bubble">
//               <div className="typing-indicator">
//                 <span></span><span></span><span></span>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       <form className="chat-input-form" onSubmit={onSendMessage}>
//         <div className="input-container">
//           <input
//             type="text"
//             value={inputMessage}
//             onChange={(e) => setInputMessage(e.target.value)}
//             placeholder="Ask me anything about your template..."
//             className="chat-input"
//           />
//           <button 
//             type="submit" 
//             className={`send-btn ${inputMessage.trim() ? 'active' : ''}`}
//             disabled={!inputMessage.trim()}
//           >
//             ➤
//           </button>
//         </div>
//       </form>
//     </div>
//   )
// }

// export default App

import { useState } from 'react'
import './App.css'
import { uploadFiles, sendChat, downloadFile } from './api'

function App() {
  const [isPreviewMode, setIsPreviewMode] = useState(false)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [jobId, setJobId] = useState(null)
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: 'Hello! I\'m your AI Template Assistant. Upload a file and I\'ll help you generate amazing templates.',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [loadingReply, setLoadingReply] = useState(false)
  const [previewContent, setPreviewContent] = useState(null)
  const [previewLoading, setPreviewLoading] = useState(false)

  // 🔹 Handle File Upload
  const handleFileUpload = async (file) => {
    try {
      const result = await uploadFiles([file])   // backend returns job_id
      setUploadedFile(file)
      setIsPreviewMode(true)
      setJobId(result.job_id)

      const newMessage = {
        id: messages.length + 1,
        type: 'assistant',
        content: `Great! I can see you've uploaded "${file.name}". What kind of template would you like me to generate from this ${getFileType(file)}?`,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, newMessage])
    } catch (err) {
      console.error("Upload failed:", err)
      alert("Upload failed. Please try again.")
    }
  }

  const getFileType = (file) => {
    if (file.type.includes('pdf')) return 'PDF document'
    if (file.type.includes('presentation')) return 'presentation'
    if (file.type.includes('sheet')) return 'spreadsheet'
    if (file.type.includes('audio')) return 'audio file'
    return 'file'
  }

  // 🔹 Handle Chat Send
  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!inputMessage.trim() || !jobId) return

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])
    const query = inputMessage
    setInputMessage('')
    setLoadingReply(true)

    try {
      const response = await sendChat(jobId, query)

      const aiText = response?.message?.content || response?.answer || "I'm still thinking about that..."

      const aiMessage = {
        id: userMessage.id + 1,
        type: 'assistant',
        content: aiText,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiMessage])

      // Also sync latest AI response to left preview
      setPreviewContent(aiText)

    } catch (err) {
      console.error("Chat error:", err)
      const errorMessage = {
        id: userMessage.id + 1,
        type: 'assistant',
        content: "⚠️ Sorry, something went wrong with the request.",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoadingReply(false)
    }
  }

  // 🔹 Handle Generate Preview
  const handleGeneratePreview = async () => {
    if (!jobId) return
    setPreviewLoading(true)
    try {
      const response = await sendChat(jobId, "Generate a preview template for this file")
      const aiText = response?.message?.content || response?.answer || "No preview generated."
      setPreviewContent(aiText)
    } catch (err) {
      console.error("Preview error:", err)
      setPreviewContent("⚠️ Failed to generate preview.")
    } finally {
      setPreviewLoading(false)
    }
  }

  // 🔹 Handle Export
  const handleExport = (format) => {
    if (!jobId) return
    downloadFile(jobId, format)
  }

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-content">
          <div className="logo">
            <div className="logo-icon">⚡</div>
            <span>TemplateAI</span>
          </div>
          <div className="user-avatar">
            <img src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&dpr=2" alt="User" />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="panels-container">
          {/* Left Panel */}
          <div className="left-panel">
            {!isPreviewMode ? (
              <UploadPanel onFileUpload={handleFileUpload} />
            ) : (
              <PreviewPanel
                file={uploadedFile}
                onBack={() => setIsPreviewMode(false)}
                previewContent={previewContent}
                previewLoading={previewLoading}
                onGenerate={handleGeneratePreview}
                onExport={handleExport}
              />
            )}
          </div>

          {/* Right Panel */}
          <div className="right-panel">
            <ChatPanel 
              messages={messages}
              inputMessage={inputMessage}
              setInputMessage={setInputMessage}
              onSendMessage={handleSendMessage}
              loadingReply={loadingReply}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 TemplateAI. All rights reserved.</p>
      </footer>
    </div>
  )
}

// 🔹 Upload Panel
function UploadPanel({ onFileUpload }) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)

  const handleDragOver = (e) => { e.preventDefault(); setIsDragOver(true) }
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragOver(false) }
  const handleDrop = (e) => { e.preventDefault(); setIsDragOver(false); if (e.dataTransfer.files.length > 0) setSelectedFile(e.dataTransfer.files[0]) }
  const handleFileSelect = (e) => { if (e.target.files[0]) setSelectedFile(e.target.files[0]) }
  const handleSubmit = () => { if (selectedFile) onFileUpload(selectedFile) }

  return (
    <div className="upload-panel">
      <h2>Upload Your Content</h2>
      <p className="subtitle">Drag & drop your files or click to browse</p>
      <div 
        className={`upload-area ${isDragOver ? 'drag-over' : ''} ${selectedFile ? 'has-file' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-input').click()}
      >
        <input
          id="file-input"
          type="file"
          accept=".pdf,.ppt,.pptx,.xls,.xlsx,.mp3,.wav"
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />

        {!selectedFile ? (
          <div className="upload-placeholder">
            <div className="upload-icon">📁</div>
            <h3>Drop your files here</h3>
            <p>Supports PDF, PPT, Excel, and Audio files</p>
            <div className="file-types">
              <span>📄 PDF</span>
              <span>📊 PPT</span>
              <span>📈 Excel</span>
              <span>🎵 Audio</span>
            </div>
          </div>
        ) : (
          <div className="file-selected">
            <div className="file-icon">📄</div>
            <div className="file-info">
              <h4>{selectedFile.name}</h4>
              <p>{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            <button 
              className="remove-file"
              onClick={(e) => { e.stopPropagation(); setSelectedFile(null) }}
            >
              ✕
            </button>
          </div>
        )}
      </div>

      <button 
        className={`submit-btn ${selectedFile ? 'active' : ''}`}
        onClick={handleSubmit}
        disabled={!selectedFile}
      >
        Submit & Preview →
      </button>
    </div>
  )
}

// 🔹 Preview Panel
function PreviewPanel({ file, onBack, previewContent, previewLoading, onGenerate, onExport }) {
  return (
    <div className="preview-panel">
      <button className="back-btn" onClick={onBack}>
        ← Back to Upload
      </button>
      <h2>Content Preview</h2>
      <div className="file-card">
        <div className="file-icon-large">📄</div>
        <div className="file-details">
          <h3>{file.name}</h3>
          <p className="file-type">PDF Document</p>
          <p className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
        </div>
        <div className="status-badge">{previewLoading ? "Generating..." : "Ready"}</div>
      </div>
      <div className="preview-content">
        {previewLoading ? (
          <div className="preview-placeholder">
            <p>Generating your template preview...</p>
          </div>
        ) : previewContent ? (
          <div className="preview-output">
            <pre style={{ whiteSpace: "pre-wrap" }}>{previewContent}</pre>
          </div>
        ) : (
          <div className="preview-placeholder">
            <p>Click Generate Template to see preview here</p>
          </div>
        )}
      </div>
      <div className="action-buttons">
        <button className="btn-secondary" onClick={() => onExport("pdf")}>Export PDF</button>
        <button className="btn-secondary" onClick={() => onExport("docx")}>Export DOCX</button>
        <button className="btn-primary" onClick={onGenerate} disabled={previewLoading}>
          {previewLoading ? "Generating..." : "Generate Template"}
        </button>
      </div>
    </div>
  )
}

// 🔹 Chat Panel
function ChatPanel({ messages, inputMessage, setInputMessage, onSendMessage, loadingReply }) {
  const formatTime = (date) =>
    date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })

  return (
    <div className="chat-panel">
      <div className="chat-header">
        <div className="assistant-info">
          <div className="assistant-avatar">🤖</div>
          <div>
            <h3>Template Assistant</h3>
            <p className="status">Online</p>
          </div>
        </div>
      </div>

      <div className="messages-area">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.type}`}>
            <div className="message-bubble">
              <p>{message.content}</p>
              <span className="message-time">{formatTime(message.timestamp)}</span>
            </div>
          </div>
        ))}
        {loadingReply && (
          <div className="message assistant">
            <div className="message-bubble">
              <div className="typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        )}
      </div>

      <form className="chat-input-form" onSubmit={onSendMessage}>
        <div className="input-container">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Ask me anything about your template..."
            className="chat-input"
          />
          <button 
            type="submit" 
            className={`send-btn ${inputMessage.trim() ? 'active' : ''}`}
            disabled={!inputMessage.trim()}
          >
            ➤
          </button>
        </div>
      </form>
    </div>
  )
}

export default App

const API_BASE = "http://localhost:8000"; // 👈 change if backend runs on different host/port

// 🔹 Upload one or more files
export async function uploadFiles(files) {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append("files", file);
  });

  const res = await fetch(`${API_BASE}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`Upload failed: ${res.statusText}`);
  }
  return res.json();
}

// 🔹 Check processing status
export async function getStatus(jobId) {
  const res = await fetch(`${API_BASE}/status/${jobId}`);
  if (!res.ok) {
    throw new Error("Failed to fetch job status");
  }
  return res.json();
}

// 🔹 Send chat message
export async function sendChat(jobId, query) {
  const res = await fetch(`${API_BASE}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ job_id: jobId, query }),
  });

  if (!res.ok) {
    throw new Error("Chat request failed");
  }
  return res.json();
}

// 🔹 Download generated file
export function downloadFile(jobId, format) {
  const url = `${API_BASE}/download/${jobId}/${format}`;
  const a = document.createElement("a");
  a.href = url;
  a.download = `${jobId}.${format}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

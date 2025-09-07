# import uuid
# from fastapi import FastAPI, UploadFile, File, BackgroundTasks, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from typing import List
# import os

# from config import UPLOAD_DIR, OUTPUT_DIR
# from models import UploadResponse, ProcessingStatus, ChatRequest, ChatResponse
# from jobs import PROCESSING_JOBS, DATA_STORE, IMAGE_STORE
# from utils.file_utils import is_allowed_file, save_upload_file
# from utils.response_utils import generate_contextual_response
# from utils.text_utils import summarize_chunks  # hypothetical function

# from parsers.pdf_parser import parse_pdf_enhanced
# from parsers.docx_parser import parse_docx_enhanced
# from parsers.pptx_parser import parse_pptx_enhanced
# from parsers.excel_parser import parse_excel_enhanced
# from parsers.image_parser import parse_standalone_image
# from generators.template_generator import generate_enhanced_template
# from generators.docx_generator import generate_docx_report
# from generators.pdf_generator import generate_pdf_report
# from generators.pptx_generator import generate_pptx_report

# app = FastAPI(title="AI Template Engine")

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"], allow_credentials=True,
#     allow_methods=["*"], allow_headers=["*"],
# )

# @app.post("/upload", response_model=UploadResponse)
# async def upload_files(background_tasks: BackgroundTasks, files: List[UploadFile] = File(...)):
#     job_id = str(uuid.uuid4())
#     PROCESSING_JOBS[job_id] = {"status": "processing", "files": []}

#     file_paths = []
#     for f in files:
#         if not is_allowed_file(f.filename):
#             raise HTTPException(status_code=400, detail=f"Unsupported file {f.filename}")
#         file_paths.append(save_upload_file(f, job_id))

#     # Process asynchronously
#     background_tasks.add_task(process_files, job_id, file_paths)

#     return UploadResponse(job_id=job_id, status="processing", num_files=len(file_paths))

# @app.get("/status/{job_id}", response_model=ProcessingStatus)
# async def get_status(job_id: str):
#     job = PROCESSING_JOBS.get(job_id)
#     if not job:
#         raise HTTPException(status_code=404, detail="Job not found")
#     return ProcessingStatus(job_id=job_id, status=job["status"], num_files=len(job["files"]))

# @app.post("/chat", response_model=ChatResponse)
# async def chat(req: ChatRequest):
#     context = " ".join([chunk["text"] for chunk in DATA_STORE.get(req.job_id, [])[:3]])
#     raw_response = generate_contextual_response(req.query, context)
    
#     # Make sure it's a string
#     if isinstance(raw_response, dict) and "message" in raw_response:
#         final_response = raw_response["message"]["content"]
#     else:
#         final_response = str(raw_response)

#     return ChatResponse(response=final_response, context=context)

# from fastapi.responses import FileResponse

# @app.get("/download/{job_id}/{format}")
# async def download(job_id: str, format: str):
#     filepath = os.path.join(OUTPUT_DIR, f"{job_id}.{format}")
#     if not os.path.exists(filepath):
#         raise HTTPException(status_code=404, detail="File not found")
    
#     # Serve the file for download
#     return FileResponse(
#         path=filepath,
#         filename=f"{job_id}.{format}",
#         media_type="application/octet-stream"
#     )



# def process_files(job_id, file_paths):
#     chunks = []
#     for file_path in file_paths:
#         ext = os.path.splitext(file_path)[1].lower()
#         if ext == ".pdf":
#             chunks.extend(parse_pdf_enhanced(file_path))
#         elif ext == ".docx":
#             chunks.extend(parse_docx_enhanced(file_path))
#         elif ext == ".pptx":
#             chunks.extend(parse_pptx_enhanced(file_path))
#         elif ext in [".xls", ".xlsx"]:
#             chunks.extend(parse_excel_enhanced(file_path))
#         elif ext in [".jpg", ".jpeg", ".png"]:
#             chunks.extend(parse_standalone_image(file_path))
    
#     DATA_STORE[job_id] = chunks
#     PROCESSING_JOBS[job_id]["status"] = "done"

#     # Generate a real summary from the chunks
#     summary_text = summarize_chunks(chunks)

#     # Store summary inside PROCESSING_JOBS
#     PROCESSING_JOBS[job_id]["summary"] = summary_text

#     sections = {"Executive Summary": summary_text}

#     # Generate exports using same summary
#     generate_docx_report(sections, os.path.join(OUTPUT_DIR, f"{job_id}.docx"))
#     generate_pdf_report(sections, os.path.join(OUTPUT_DIR, f"{job_id}.pdf"))
#     generate_pptx_report(sections, os.path.join(OUTPUT_DIR, f"{job_id}.pptx"))


# @app.get("/summary/{job_id}")
# async def get_summary(job_id: str):
#     # Check job exists and is done
#     job = PROCESSING_JOBS.get(job_id)
#     if not job:
#         raise HTTPException(status_code=404, detail="Job not found")
#     if job["status"] != "done":
#         raise HTTPException(status_code=400, detail="Job still processing")

#     # Use the already-stored chunks
#     chunks = DATA_STORE.get(job_id, [])
#     if not chunks:
#         raise HTTPException(status_code=404, detail="No data available")

#     # Either regenerate or (better) reuse same summary text
#     summary_text = summarize_chunks(chunks)

#     return {"job_id": job_id, "summary": summary_text}
import uuid
from fastapi import FastAPI, UploadFile, File, BackgroundTasks, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import os

from config import UPLOAD_DIR, OUTPUT_DIR
from models import UploadResponse, ProcessingStatus, ChatRequest, ChatResponse
from jobs import PROCESSING_JOBS, DATA_STORE, IMAGE_STORE
from utils.file_utils import is_allowed_file, save_upload_file
from utils.response_utils import generate_contextual_response
from utils.text_utils import summarize_chunks  # hypothetical function

from parsers.pdf_parser import parse_pdf_enhanced
from parsers.docx_parser import parse_docx_enhanced
from parsers.pptx_parser import parse_pptx_enhanced
from parsers.excel_parser import parse_excel_enhanced
from parsers.image_parser import parse_standalone_image
from generators.template_generator import generate_enhanced_template
from generators.docx_generator import generate_docx_report
from generators.pdf_generator import generate_pdf_report
from generators.pptx_generator import generate_pptx_report

from fastapi.responses import FileResponse

app = FastAPI(title="AI Template Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_credentials=True,
    allow_methods=["*"], allow_headers=["*"],
)

# -------------------- Upload Endpoint --------------------
@app.post("/upload", response_model=UploadResponse)
async def upload_files(background_tasks: BackgroundTasks, files: List[UploadFile] = File(...)):
    job_id = str(uuid.uuid4())
    PROCESSING_JOBS[job_id] = {"status": "processing", "files": []}

    file_paths = []
    for f in files:
        if not is_allowed_file(f.filename):
            raise HTTPException(status_code=400, detail=f"Unsupported file {f.filename}")
        file_paths.append(save_upload_file(f, job_id))

    # Process asynchronously
    background_tasks.add_task(process_files, job_id, file_paths)

    return UploadResponse(job_id=job_id, status="processing", num_files=len(file_paths))


# -------------------- Status Endpoint --------------------
@app.get("/status/{job_id}", response_model=ProcessingStatus)
async def get_status(job_id: str):
    job = PROCESSING_JOBS.get(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return ProcessingStatus(job_id=job_id, status=job["status"], num_files=len(job["files"]))


# -------------------- Chat Endpoint --------------------
@app.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    context = " ".join([chunk["text"] for chunk in DATA_STORE.get(req.job_id, [])[:3]])
    raw_response = generate_contextual_response(req.query, context)
    
    if isinstance(raw_response, dict) and "message" in raw_response:
        final_response = raw_response["message"]["content"]
    else:
        final_response = str(raw_response)

    # Store query → response pair for preview + export
    if "sections" not in PROCESSING_JOBS[req.job_id]:
        PROCESSING_JOBS[req.job_id]["sections"] = {}
    PROCESSING_JOBS[req.job_id]["sections"][req.query] = final_response

    # Chat reply only confirms
    return ChatResponse(response="Preview is given", context=context)


# -------------------- Download Endpoint --------------------
@app.get("/download/{job_id}/{format}")
async def download(job_id: str, format: str):
    job = PROCESSING_JOBS.get(job_id)
    if not job or "sections" not in job:
        raise HTTPException(status_code=404, detail="No content available for this job")

    sections = job["sections"]

    filepath = os.path.join(OUTPUT_DIR, f"{job_id}.{format}")

    if format == "docx":
        generate_docx_report(sections, filepath)
    elif format == "pdf":
        generate_pdf_report(sections, filepath)
    elif format == "pptx":
        generate_pptx_report(sections, filepath)
    else:
        raise HTTPException(status_code=400, detail="Unsupported format")

    return FileResponse(path=filepath, filename=f"{job_id}.{format}", media_type="application/octet-stream")


# -------------------- Processing Function --------------------
def process_files(job_id, file_paths):
    chunks = []
    for file_path in file_paths:
        ext = os.path.splitext(file_path)[1].lower()
        if ext == ".pdf":
            chunks.extend(parse_pdf_enhanced(file_path))
        elif ext == ".docx":
            chunks.extend(parse_docx_enhanced(file_path))
        elif ext == ".pptx":
            chunks.extend(parse_pptx_enhanced(file_path))
        elif ext in [".xls", ".xlsx"]:
            chunks.extend(parse_excel_enhanced(file_path))
        elif ext in [".jpg", ".jpeg", ".png"]:
            chunks.extend(parse_standalone_image(file_path))
    
    DATA_STORE[job_id] = chunks
    PROCESSING_JOBS[job_id]["status"] = "done"

    # Initialize sections with a summary first
    summary_text = summarize_chunks(chunks)
    PROCESSING_JOBS[job_id]["sections"] = {"Executive Summary": summary_text}

    # Generate first exports
    generate_docx_report(PROCESSING_JOBS[job_id]["sections"], os.path.join(OUTPUT_DIR, f"{job_id}.docx"))
    generate_pdf_report(PROCESSING_JOBS[job_id]["sections"], os.path.join(OUTPUT_DIR, f"{job_id}.pdf"))
    generate_pptx_report(PROCESSING_JOBS[job_id]["sections"], os.path.join(OUTPUT_DIR, f"{job_id}.pptx"))


# -------------------- Summary Endpoint --------------------
@app.get("/summary/{job_id}")
async def get_summary(job_id: str):
    job = PROCESSING_JOBS.get(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    if job["status"] != "done":
        raise HTTPException(status_code=400, detail="Job still processing")

    sections = job.get("sections", {})
    return {"job_id": job_id, "sections": sections}

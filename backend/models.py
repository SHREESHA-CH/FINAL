from pydantic import BaseModel
from typing import List, Dict

class ChatRequest(BaseModel):
    job_id: str
    query: str

class UploadResponse(BaseModel):
    job_id: str
    status: str
    num_files: int

class ProcessingStatus(BaseModel):
    job_id: str
    status: str
    num_files: int

class ChatResponse(BaseModel):
    response: str
    context: str

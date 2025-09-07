import os

# Directories
UPLOAD_DIR = "uploads"
OUTPUT_DIR = "outputs"
TEMP_DIR = "temp"
IMAGE_DIR = "processed_images"

for d in [UPLOAD_DIR, OUTPUT_DIR, TEMP_DIR, IMAGE_DIR]:
    os.makedirs(d, exist_ok=True)

# Allowed extensions
ALLOWED_EXTENSIONS = {".pdf", ".docx", ".pptx", ".xlsx", ".jpg", ".jpeg", ".png"}

# Server config
SERVER_HOST = "127.0.0.1"
SERVER_PORT = 8000

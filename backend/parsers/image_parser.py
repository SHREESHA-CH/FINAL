import pytesseract
from PIL import Image
import os
from config import IMAGE_DIR

def ocr_image_enhanced(file_path):
    img = Image.open(file_path)
    text = pytesseract.image_to_string(img)
    return text.strip()

def parse_standalone_image(file_path):
    text = ocr_image_enhanced(file_path)
    output_path = os.path.join(IMAGE_DIR, os.path.basename(file_path))
    os.rename(file_path, output_path)
    return [{"text": text, "source": output_path}]

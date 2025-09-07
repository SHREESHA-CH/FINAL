from PyPDF2 import PdfReader

def parse_pdf_enhanced(file_path):
    chunks = []
    reader = PdfReader(file_path)
    for i, page in enumerate(reader.pages):
        text = page.extract_text()
        if text:
            chunks.append({
                "text": text,
                "source": file_path,
                "page": i+1
            })
    return chunks

import docx

def parse_docx_enhanced(file_path):
    doc = docx.Document(file_path)
    chunks = []
    for i, para in enumerate(doc.paragraphs):
        if para.text.strip():
            chunks.append({
                "text": para.text,
                "source": file_path,
                "paragraph": i+1
            })
    return chunks

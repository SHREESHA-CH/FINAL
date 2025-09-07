from pptx import Presentation

def parse_pptx_enhanced(file_path):
    prs = Presentation(file_path)
    chunks = []
    for i, slide in enumerate(prs.slides):
        text = " ".join([shape.text for shape in slide.shapes if hasattr(shape, "text")])
        if text.strip():
            chunks.append({
                "text": text,
                "source": file_path,
                "slide": i+1
            })
    return chunks

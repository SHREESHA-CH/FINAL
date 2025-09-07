from docx import Document

def generate_docx_report(sections, filepath):
    doc = Document()
    for section, content in sections.items():
        doc.add_heading(section, level=1)
        doc.add_paragraph(content)
    doc.save(filepath)

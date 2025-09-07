# from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
# from reportlab.lib.styles import getSampleStyleSheet
# from reportlab.lib.units import inch

# def generate_pdf_report(sections, filepath):
#     doc = SimpleDocTemplate(filepath)
#     styles = getSampleStyleSheet()
#     elements = []
#     for section, content in sections.items():
#         elements.append(Paragraph(f"<b>{section}</b>", styles["Heading2"]))
#         elements.append(Spacer(1, 0.2 * inch))
#         elements.append(Paragraph(content, styles["Normal"]))
#         elements.append(Spacer(1, 0.2 * inch))
#     doc.build(elements)
# pdf_generator.py

from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.lib.pagesizes import LETTER
import os

def generate_pdf_report(sections: dict, filepath: str):
    """
    Generates a PDF report from the provided sections.

    Args:
        sections (dict): A dictionary with section titles as keys and content as values.
        filepath (str): The file path where the PDF will be saved.
    """
    # Ensure output directory exists
    os.makedirs(os.path.dirname(filepath), exist_ok=True)

    # Create the PDF document
    doc = SimpleDocTemplate(filepath, pagesize=LETTER)
    styles = getSampleStyleSheet()
    elements = []

    # Loop through sections and add them to the document
    for section_title, content in sections.items():
        # Add section heading
        elements.append(Paragraph(f"<b>{section_title}</b>", styles["Heading2"]))
        elements.append(Spacer(1, 0.2 * inch))

        # Add section content
        elements.append(Paragraph(content.replace("\n", "<br />"), styles["Normal"]))
        elements.append(Spacer(1, 0.2 * inch))

    # Build the PDF
    doc.build(elements)

from pptx import Presentation

def generate_pptx_report(sections, filepath):
    prs = Presentation()
    for section, content in sections.items():
        slide = prs.slides.add_slide(prs.slide_layouts[1])
        title, body = slide.shapes.title, slide.placeholders[1]
        title.text = section
        body.text = content
    prs.save(filepath)

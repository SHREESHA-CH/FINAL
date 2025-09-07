import ollama

def generate_enhanced_template(section, context, tone="professional"):
    prompt = f"""
    Write a {tone} report section titled "{section}" based strictly on this context:
    {context}
    """
    response = ollama.chat(model="llama2", messages=[{"role": "user", "content": prompt}])
    return response["message"]["content"]

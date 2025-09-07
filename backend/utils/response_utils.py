def generate_contextual_response(query, context):
    # Simple heuristic-based reply
    if query.lower() in context.lower():
        return f"I found information related to '{query}' in the document:\n\n{context}"
    return f"Sorry, I could not find relevant information about '{query}'."
def generate_contextual_response(query, context):
    print("AI called with query:", query)
    print("Context used:", context)
    
    # Example using Ollama
    import ollama
    response = ollama.chat(model="llama2:7b", messages=[{"role": "user", "content": query + " " + context}])
    print("AI response:", response)
    return response

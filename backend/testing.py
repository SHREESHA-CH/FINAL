import ollama
response = ollama.chat(model="llama2:7b", messages=[{"role": "user", "content": query + " " + context}])

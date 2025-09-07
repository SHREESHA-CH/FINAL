def summarize_chunks(chunks):
    """
    Summarizes a list of text chunks.
    For now, returns the first 3 chunks concatenated, or a placeholder if empty.
    """
    if not chunks:
        return "No content to summarize."
    return " ".join(chunk.get("text", "") for chunk in chunks[:3])
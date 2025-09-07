import pandas as pd

def parse_excel_enhanced(file_path):
    df = pd.read_excel(file_path)
    text = df.to_string()
    return [{"text": text, "source": file_path, "sheet": "Sheet1"}]

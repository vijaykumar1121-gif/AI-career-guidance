import google.generativeai as genai

genai.configure(api_key="AIzaSyB1CFEpHGF_sNmyrFVKy899pBDztr8MpaM")
for m in genai.list_models():
    print(m.name)
from fastapi import FastAPI, Request, Form
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
import openai
import os

# Set your OpenAI API key
openai.api_key = "YOUR_OPENAI_API_KEY"

app = FastAPI()
app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

chat_history = []  # global chat history

@app.get("/")
async def home(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})

@app.post("/chat")
async def chat(message: str = Form(...)):
    global chat_history
    # add user message
    chat_history.append({"role": "user", "content": message})

    # OpenAI GPT-3.5 chat
    response = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=chat_history,
        max_tokens=150,
        temperature=0.7
    )
    bot_reply = response['choices'][0]['message']['content'].strip()

    # add bot reply to history
    chat_history.append({"role": "assistant", "content": bot_reply})

    return JSONResponse({"response": bot_reply})

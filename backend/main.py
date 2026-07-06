from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Frontend ko connect karne ke liye CORS policy allow kar rahe hain
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ye raha aapka fixed number jo backend me store hai
MY_FIXED_NUMBER = 505

@app.get("/api/number")
def get_number():
    return {"number": MY_FIXED_NUMBER}
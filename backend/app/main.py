from fastapi import FastAPI
from app.routes import (
    auth, 
    products, 
    carts,
    order,
    payment,
    vendor,
    admin 
) 
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(
    title = "Multi-Vendor E-commerce Platform", 
    description="This is a e-commerce",
    version= "1.0.0"
    )
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth.router)

app.include_router(products.router)

app.include_router(carts.router)

app.include_router(order.router)

app.include_router(payment.router)

app.include_router(vendor.router)

app.include_router(admin.router)

@app.get("/")
def root():
    return {"message":"API is working!"}



from fastapi import Depends, APIRouter, HTTPException
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.core.dependencies import verify_role
from app.utils.response import success_response, error_response
from app.schemas.products import CreateProduct, UpdateProduct
from app.services.product_service import (
    create_product,
    view_products,
    get_product_by_id,
    get_vendor_products,
    update_product,
    delete_product
)

router = APIRouter(prefix="/products", tags=["Products"])

@router.post("/")
def add_product(
    payload: CreateProduct,  
    db:Session = Depends(get_db),
    current_user = Depends(verify_role("vendor"))
    ):

    products = create_product(payload, current_user.id, db)

    return success_response(
        message="New product created",
        data = products
    )

@router.get("/list")
def list_products(
    db:Session = Depends(get_db),
    current_user = Depends(verify_role("vendor"))
    ):
    products = view_products(db)
    
    return success_response(
        message="Product list fetched!",
        data = products 
    )

@router.get("/myproduct")
def get_my_products(
    db: Session = Depends(get_db),
    current_user = Depends(verify_role("vendor"))
):
    products = get_vendor_products(current_user.id, db)
    return success_response(
        message="Own products fetched!",
        data = products
    )

@router.get("/{product_id}")
def search_product(
    product_id: int, 
    db: Session = Depends(get_db),
    current_user = Depends(verify_role("vendor"))
):
    product = get_product_by_id(product_id, db)

    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    return success_response(
        message="Product fetched by id!",
        data = product
    )

@router.put("/{product_id}")
def edit_product(
    product_id: int,
    product: UpdateProduct,
    db: Session = Depends(get_db),
    current_user = Depends(verify_role("vendor"))
):

    updated = update_product(product_id, current_user.id, product, db)

    if not updated:
        raise HTTPException(status_code=404, detail="Product not found or not yours")
    
    return success_response(
        message="Product updated successfully",
        data = product
    )

@router.delete("/{product_id}")
def remove_product(
    product_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(verify_role("vendor"))
):

    result = delete_product(product_id, current_user.id, db)

    if not result:
        raise HTTPException(status_code=404, detail="Product not found or not yours")

    return success_response(
        message="Product removed successfully",
    )



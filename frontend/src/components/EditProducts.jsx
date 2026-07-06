function EditProduct({ product, onEdit, onDelete }) {

    return (

        <div className="card h-100 shadow-sm">

            {/* PRODUCT INFO */}
            <div className="card-body">

                <h5 className="card-title">
                    {product.name}
                </h5>

                <p className="mb-1">
                    <strong>Price:</strong> ₹ {product.price}
                </p>

                <p className="mb-1">
                    <strong>Stock:</strong> {product.stock}
                </p>

                <p className="mb-2">
                    <strong>Category:</strong> {product.category}
                </p>

                {/* ACTION BUTTONS */}
                <div className="d-flex justify-content-between mt-3">

                    {/* EDIT BUTTON */}
                    <button
                        className="btn btn-primary btn-sm"
                        onClick={() => onEdit(product)}
                    >
                        Edit
                    </button>

                    {/* DELETE BUTTON */}
                    <button
                        className="btn btn-danger btn-sm"
                        onClick={() => onDelete(product.id)}
                    >
                        Delete
                    </button>

                </div>

            </div>

        </div>
    );
}

export default EditProduct;
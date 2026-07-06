function OnlyProducts({ product }) {

    return (

        <div className="card h-100 shadow-sm">

            {/* BODY */}
            <div className="card-body">

                <h5 className="card-title">
                    {product.name}
                </h5>

                <p className="card-text">
                    {product.description}
                </p>

                <p className="fw-bold">
                    ₹ {product.price}
                </p>

                <p>
                    Stock: {product.stock}
                </p>

                <span className="badge bg-secondary">
                    {product.category}
                </span>

            </div>

        </div>
    );
}

export default OnlyProducts;
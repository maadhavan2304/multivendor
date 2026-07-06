function ProductCard({ product, onAddToCart }) {

    return (

        <div className="card h-100">

            <div className="card-body">

                <h5>{product.name}</h5>

                <p>{product.description}</p>

                <p><strong>₹ {product.price}</strong></p>

                <button
                    className="btn btn-primary"
                    onClick={() => onAddToCart(product)}
                >
                    Add To Cart
                </button>

            </div>

        </div>

    );
}

export default ProductCard;
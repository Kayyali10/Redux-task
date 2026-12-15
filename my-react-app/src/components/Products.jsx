import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

function Products() {

    // Get dispatch function
    const dispatch = useDispatch();

    // Products data
    const products = [
        {
            id: 1,
            name: "Laptop",
            price: 500
        },
        {
            id: 2,
            name: "Headphones",
            price: 35
        },
        {
            id: 3,
            name: "Mouse",
            price: 15
        },
        {
            id: 4,
            name: "Keyboard",
            price: 25
        }
    ];

    return (

        <div className="products">

            <h2>Our Products</h2>

            <div className="products-container">

                {/* Display all products */}
                {products.map((product) => (

                    <div
                        className="product-card"
                        key={product.id}
                    >

                        <h3>{product.name}</h3>

                        <p>{product.price} JOD</p>

                        {/* Send product to Redux */}
                        <button
                            onClick={() =>
                                dispatch(addToCart(product))
                            }
                        >
                            Add to Cart
                        </button>

                    </div>

                ))}

            </div>

        </div>

    );
}

export default Products;
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../redux/cartSlice";


function Header() {

    // Get cart items from Redux store
    const items = useSelector(
        (state) => state.cart.items
    );

    // Show or hide the cart
    const [showCart, setShowCart] = useState(false);

    const dispatch = useDispatch();

    // Calculate total quantity
    const totalQuantity = items.reduce(
        (total, item) => total + item.quantity, 0
    );

    // Calculate total price
    const totalPrice = items.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    return (

        <header className="header">

            <h2>My Store</h2>

            {/* Cart button */}
            <button onClick={() => setShowCart(!showCart)}>
                🛒 Cart ({totalQuantity})
            </button>

            {/* Show cart when button is clicked */}
            {showCart && (

                <div className="cart-box">

                    <h3>Shopping Cart</h3>

                    {items.length === 0 ? (

                        <p>Your cart is empty</p>

                    ) : (

                        items.map((item) => (

                            <div key={item.id} className="cart-item">

                                <p>{item.name}</p>

                                <p>Quantity: {item.quantity}</p>

                                <p>
                                    Price: {item.price * item.quantity} JOD
                                </p>

                                <button
                                    className="remove-btn"
                                    onClick={() => dispatch(removeFromCart(item.id))}
                                >
                                    Remove
                                </button>

                                <hr />

                            </div>

                        ))

                    )}

                    <h3>Total: {totalPrice} JOD</h3>

                </div>

            )}

        </header>

    );
}

export default Header;
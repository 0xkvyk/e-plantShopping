import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const CartItem = ({ onContinueShopping }) => {

  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  // Convert the stored price into a numeric value.
  const getUnitPrice = (cost) => {
    return Number(String(cost).replace(/[$,]/g, ''));
  };

  // Calculate the total number of plants in the cart.
  const calculateTotalQuantity = () => {
    return cart.reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  // Calculate the total cost of an individual plant type.
  const calculateTotalCost = (item) => {
    return getUnitPrice(item.cost) * item.quantity;
  };

  // Calculate the total cost of all plants in the cart.
  const calculateTotalAmount = () => {
    return cart.reduce(
      (total, item) => total + calculateTotalCost(item),
      0
    );
  };

  // Increase the quantity by one.
  const handleIncrement = (item) => {
    dispatch(
      updateQuantity({
        name: item.name,
        quantity: item.quantity + 1
      })
    );
  };

  // Decrease the quantity by one.
  // Remove the item when the quantity reaches zero.
  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          name: item.name,
          quantity: item.quantity - 1
        })
      );
    } else {
      dispatch(removeItem(item.name));
    }
  };

  // Remove the selected plant completely.
  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  // Navigate back to the product listing page.
  const handleContinueShopping = (event) => {
    onContinueShopping(event);
  };

  // Display the checkout placeholder.
  const handleCheckoutShopping = () => {
    alert('Coming Soon! Checkout functionality will be available in the future.');
  };

  return (
    <main className="cart-container">

      <h1 className="cart-page-heading">
        Your Shopping Cart
      </h1>

      <section className="cart-summary" aria-live="polite">

        <h2>
          Total Number of Plants: {calculateTotalQuantity()}
        </h2>

        <h2>
          Total Cart Amount: ${calculateTotalAmount().toFixed(2)}
        </h2>

      </section>

      {cart.length === 0 ? (

        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>
            Explore our houseplant collection and add
            your favourite plants to the cart.
          </p>
        </div>

      ) : (

        <div className="cart-items-list">

          {cart.map(item => (

            <article
              className="cart-item"
              key={item.name}
            >

              <img
                className="cart-item-image"
                src={item.image}
                alt={item.name}
              />

              <div className="cart-item-details">

                <h3 className="cart-item-name">
                  {item.name}
                </h3>

                <div className="cart-item-cost">
                  Unit Price: ${getUnitPrice(item.cost).toFixed(2)}
                </div>

                <div className="cart-item-quantity">

                  <button
                    type="button"
                    className="cart-item-button cart-item-button-dec"
                    onClick={() => handleDecrement(item)}
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    -
                  </button>

                  <span className="cart-item-quantity-value">
                    {item.quantity}
                  </span>

                  <button
                    type="button"
                    className="cart-item-button cart-item-button-inc"
                    onClick={() => handleIncrement(item)}
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    +
                  </button>

                </div>

                <div className="cart-item-total">
                  Total: ${calculateTotalCost(item).toFixed(2)}
                </div>

                <button
                  type="button"
                  className="cart-item-delete"
                  onClick={() => handleRemove(item)}
                >
                  Delete
                </button>

              </div>

            </article>

          ))}

        </div>

      )}

      <div className="total_cart_amount">
        Grand Total: ${calculateTotalAmount().toFixed(2)}
      </div>

      <div className="continue_shopping_btn">

        <button
          type="button"
          className="get-started-button"
          onClick={handleContinueShopping}
        >
          Continue Shopping
        </button>

        <button
          type="button"
          className="get-started-button1"
          onClick={handleCheckoutShopping}
        >
          Checkout
        </button>

      </div>

    </main>
  );
};

export default CartItem;

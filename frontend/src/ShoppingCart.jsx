
function ShoppingCart({ cartItems = [], onRemoveItem, onUpdateQuantity }) {
  const total = cartItems.reduce(
    (sum, item) => sum + (item.book?.price || 0) * item.quantity,
    0
  )

  return (
    <div>
      <h2>My Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.book?._id}>
            <h3>{item.book?.title}</h3>
            <p>Price: {item.book?.price} EGP</p>
            <p>Quantity: {item.quantity}</p>

            <button
              onClick={() => onUpdateQuantity(item.book._id, item.quantity - 1)}
              disabled={item.quantity <= 1}
            >
              -
            </button>

            <button
              onClick={() => onUpdateQuantity(item.book._id, item.quantity + 1)}
            >
              +
            </button>

            <button onClick={() => onRemoveItem(item.book._id)}>
              Remove
            </button>
          </div>
        ))
      )}

      <h3>Total: {total} EGP</h3>
    </div>
  )
}

export default ShoppingCart

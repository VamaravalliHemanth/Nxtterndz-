// Write your code here
import CartContext from '../../context/CartContext'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const totalItems = cartList.length
      const totaPrice = cartList.reduce(
        (acc, cartItem) => acc + cartItem.quantity * cartItem.price,
        0,
      )
      return (
        <div className="d-flex justify-content-end">
          <div className="my-5">
            <h1 className="text-secondary">
              Order Total :{' '}
              <span className="text-black fw-bold">Rs {totaPrice}</span>
            </h1>
            <div>
              <p>{totalItems} items in cart</p>
              <button type="button" className="btn btn-primary w-100">
                Checkout
              </button>
            </div>
          </div>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary

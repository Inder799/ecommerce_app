export const ProductCard = ({ product }) => {
  return (
    <div className="card card-vertical d-flex direction-column relative shadow">
      <div className="card-image-container">
        <img className="card-image" src={product.images[0]} alt="shoes" />
      </div>
      <div className="card-details">
        <div className="card-des">{product.title}</div>
        <div className="card-description">
          <p className="card-price">Rs. {product.price * 90}</p>
        </div>
        <div className="cta-btn">
          <button className="button btn-primary btn-icon cart-btn d-flex                          align-center justify-center gap cursor btn-margin">
            <span className="material-icons-outlined text-3xl hover:cursor-pointer">
              shopping_cart
            </span>
            Add To Cart
          </button>
          <button className="button btn-primary btn-icon cart-btn d-flex                          align-center justify-center gap cursor btn-margin">
            <span className="material-icons-outlined text-3xl hover:cursor-pointer">
              favorite
            </span>
            Add To Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

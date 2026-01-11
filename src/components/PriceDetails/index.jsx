import { useCart } from "../../context/cart-context";
import { getTotalCartAmount } from "../../utils/getTotalCartAmount";

export const PriceDetails = () => {
  const { cart } = useCart();
  const totalAmount = getTotalCartAmount(cart);

  const deliveryCharge = 49;
  return (
    <div className="w-[300px] bg-[#fafafa] p-4">
      <p className="text-2xl border-b">Price Details</p>
      <div className="flex flex-col gap-5 border-b p-2">
        <div className="flex">
          <p>Price ({cart.length}) </p>
          <p className="ml-auto">Rs. {totalAmount}</p>
        </div>
        <div className="flex">
          <p>Delivery Charge</p>
          <p className="ml-auto">Rs.{deliveryCharge}</p>
        </div>
      </div>
      <div className="flex border-b p-2">
        <p>Total Amout</p>
        <p className="ml-auto">Rs. {totalAmount + deliveryCharge}</p>
      </div>
      <div className="p-2">
        <button
          className="button btn-primary btn-icon cart-btn
        d-flex
        align-center
        justify-center
        gap
        cursor
        btn-margin"
        >
          PLACE ORDER
        </button>
      </div>
    </div>
  );
};

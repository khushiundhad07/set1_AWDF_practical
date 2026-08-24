import { useState } from "react";

function OrderPage() {
  const [selectedRestaurant, setSelectedRestaurant] = useState("");
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Order submitted successfully!");
  };

  return (
    <div>
      <h1>Place Your Order</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Restaurant: </label>
          <select
            value={selectedRestaurant}
            onChange={(event) => setSelectedRestaurant(event.target.value)}
          >
            <option value="">Select Restaurant</option>
            <option value="Spice Garden">Spice Garden</option>
            <option value="Pizza Palace">Pizza Palace</option>
            <option value="Burger House">Burger House</option>
          </select>
        </div>

        <div>
          <label>Item Name: </label>
          <input
            type="text"
            value={itemName}
            onChange={(event) => setItemName(event.target.value)}
            placeholder="Enter item name"
          />
        </div>

        <div>
          <label>Quantity: </label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />
        </div>

        <div>
          <label>Delivery Address: </label>
          <input
            type="text"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Enter delivery address"
          />
        </div>

        <button type="submit">Place Order</button>
      </form>

      <hr />

      <h3>Current Order</h3>
      <p>Restaurant: {selectedRestaurant || "Not selected"}</p>
      <p>Item: {itemName || "Not entered"}</p>
      <p>Quantity: {quantity}</p>
      <p>Address: {address || "Not entered"}</p>
    </div>
  );
}

export default OrderPage;
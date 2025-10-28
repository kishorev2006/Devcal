import { useState } from "react";
import "./App.css";

function App() {
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [finalPrice, setFinalPrice] = useState(null);

  const calculateDiscount = () => {
    const original = parseFloat(price);
    const discountPercent = parseFloat(discount);

    if (isNaN(original) || isNaN(discountPercent)) {
      alert("Please enter valid numbers!");
      return;
    }

    const discountAmount = (original * discountPercent) / 100;
    const total = original - discountAmount;
    setFinalPrice(total.toFixed(2));
  };

  const reset = () => {
    setPrice("");
    setDiscount("");
    setFinalPrice(null);
  };

  return (
    <div className="app">
      <h1>💰 Discount Calculator</h1>

      <div className="input-group">
        <label>Original Price:</label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Enter price"
        />
      </div>

      <div className="input-group">
        <label>Discount (%):</label>
        <input
          type="number"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
          placeholder="Enter discount"
        />
      </div>

      <div className="buttons">
        <button onClick={calculateDiscount}>Calculate</button>
        <button onClick={reset}>Reset</button>
      </div>

      {finalPrice && (
        <h2>
          Final Price: <span>₹{finalPrice}</span>
        </h2>
      )}
    </div>
  );
}

export default App;

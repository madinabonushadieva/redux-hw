import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { buyIceCream, addIceCream } from "../redux/iceCream/iceCreamActions";

function IceCreamContainer() {
  const numOfIceCreams = useSelector((state) => state.iceCream.numOfIceCreams);
  const dispatch = useDispatch();
  const [number, setNumber] = useState(1);

  const handleAdd = () => {
    const count = Number(number);
    if (Number.isInteger(count) && count > 0) {
      dispatch(addIceCream(count));
    }
  };

  return (
    <div className="card">
      <h2>🍦 Ice cream soni: {numOfIceCreams}</h2>
      <button onClick={() => dispatch(buyIceCream())} disabled={numOfIceCreams === 0}>
        Buy Ice cream
      </button>
      <div>
        <input
          type="number"
          min="1"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />
        <button onClick={handleAdd}>Add Ice cream</button>
      </div>
    </div>
  );
}

export default IceCreamContainer;

import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { buyCake, addCake } from "../redux/cake/cakeActions";

function CakeContainer() {
  const numOfCakes = useSelector((state) => state.cake.numOfCakes);
  const dispatch = useDispatch();
  const [number, setNumber] = useState(1);

  const handleAdd = () => {
    const count = Number(number);
    if (Number.isInteger(count) && count > 0) {
      dispatch(addCake(count));
    }
  };

  return (
    <div className="card">
      <h2>🎂 Cake soni: {numOfCakes}</h2>
      <button onClick={() => dispatch(buyCake())} disabled={numOfCakes === 0}>
        Buy Cake
      </button>
      <div>
        <input
          type="number"
          min="1"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />
        <button onClick={handleAdd}>Add Cake</button>
      </div>
    </div>
  );
}

export default CakeContainer;

import { BUY_ICE_CREAM, ADD_ICE_CREAM } from "./iceCreamTypes";

const initialState = {
  numOfIceCreams: 20,
};

const iceCreamReducer = (state = initialState, action) => {
  switch (action.type) {
    case BUY_ICE_CREAM:
      if (state.numOfIceCreams === 0) return state;
      return {
        ...state,
        numOfIceCreams: state.numOfIceCreams - 1,
      };

    case ADD_ICE_CREAM:
      return {
        ...state,
        numOfIceCreams: state.numOfIceCreams + action.payload,
      };

    default:
      return state;
  }
};

export default iceCreamReducer;

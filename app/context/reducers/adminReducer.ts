import { PropertyData } from "../types";

const initialState = {
  data: null,
  error: null,
};

const adminReducer = (
  state = initialState,
  action: { type: string; payload: PropertyData[] }
) => {
  switch (action.type) {
    case "SET_ADMINALLPROPERTIES":
      return {
        ...state,
        data: action.payload,
        error: null,
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default adminReducer;

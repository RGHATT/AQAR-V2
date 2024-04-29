import { PropertyData } from "../types";

const initialState = {
  properties: null,
  favorites: null,
  error: null,
};

const propertiesReducer = (
  state = initialState,
  action: { type: string; payload: PropertyData[] }
) => {
  switch (action.type) {
    case "SET_ALLPROPERTIES":
      return {
        ...state,
        properties: action.payload,
        error: null,
      };
    case "SET_FAVORITES":
      return {
        ...state,
        favorites: action.payload,
        error: null,
      };
    case "SET_ERROR":
      return {
        ...state,
        properties: null,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default propertiesReducer;

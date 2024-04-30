import { FiltersData } from "../types";

const initialState = {
  myRequests: [],
  error: null,
};

const requestsReducer = (
  state = initialState,
  action: { type: string; payload: FiltersData[] }
) => {
  switch (action.type) {
    case "SET_MYREQUESTS":
      return {
        ...state,
        myRequests: action.payload,
        error: null,
      };

    case "SET_ERROR":
      return {
        ...state,
        myRequests: [],
        error: action.payload,
      };

    default:
      return state;
  }
};

export default requestsReducer;

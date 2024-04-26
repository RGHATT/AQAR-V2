import { User } from "../types";

const initialState = {
  user: null,
  error: null,
};

const authReducer = (
  state = initialState,
  action: { type: string; payload: User }
) => {
  switch (action.type) {
    case "SET_USER":
      return {
        ...state,
        user: action.payload,
        error: null,
      };
    case "SIGN_OUT":
      return {
        ...state,
        user: null,
        error: null,
      };
    case "SET_ERROR":
      return {
        ...state,
        user: null,
        error: action.payload,
      };
    case "LOGOUT_SUCCESS":
      return {
        ...state,
        user: null,
        error: null,
      };
    default:
      return state;
  }
};

export default authReducer;

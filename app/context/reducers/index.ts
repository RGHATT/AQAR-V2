import { combineReducers } from "redux";
import authReducer from "./authReducer";
import propertiesReducer from "./propertiesReducer";

const rootReducer = combineReducers({
  auth: authReducer,
  data: propertiesReducer,
});

export default rootReducer;
export type RootState = ReturnType<typeof rootReducer>;

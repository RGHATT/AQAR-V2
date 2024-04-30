import { combineReducers } from "redux";
import authReducer from "./authReducer";
import propertiesReducer from "./propertiesReducer";
import requestsReducer from "./requestsReducer";

const rootReducer = combineReducers({
  auth: authReducer,
  data: propertiesReducer,
  requests: requestsReducer,
});

export default rootReducer;
export type RootState = ReturnType<typeof rootReducer>;

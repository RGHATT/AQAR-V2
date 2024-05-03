import { combineReducers } from "redux";
import authReducer from "./authReducer";
import propertiesReducer from "./propertiesReducer";
import requestsReducer from "./requestsReducer";
import adminReducer from "./adminReducer";

const rootReducer = combineReducers({
  auth: authReducer,
  data: propertiesReducer,
  requests: requestsReducer,
  admin: adminReducer,
});

export default rootReducer;
export type RootState = ReturnType<typeof rootReducer>;

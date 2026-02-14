import { createStore } from "redux";
import userReducer from "./userReducer";

const store = createStore(
  userReducer,
  // enable Redux DevTools if available
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__(),
);

export default store;

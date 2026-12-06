import { configureStore } from "@reduxjs/toolkit";
import travelReducer from "./slices/travelSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      travel: travelReducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

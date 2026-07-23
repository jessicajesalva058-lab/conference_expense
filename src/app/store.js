import { configureStore } from "@reduxjs/toolkit";
import conferenceReducer from "../features/conference/conferenceSlice";

export const store = configureStore({
  reducer: {
    conference: conferenceReducer,
  },
});

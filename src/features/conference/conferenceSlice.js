import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  rooms: {},
  addons: {},
  meals: {},
};

const conferenceSlice = createSlice({
  name: "conference",
  initialState,
  reducers: {
    incrementRoom: (state, action) => {
      const room = action.payload;
      state.rooms[room] = (state.rooms[room] || 0) + 1;
    },

    decrementRoom: (state, action) => {
      const room = action.payload;
      if ((state.rooms[room] || 0) > 0) {
        state.rooms[room]--;
      }
    },

    incrementAddon: (state, action) => {
      const addon = action.payload;
      state.addons[addon] = (state.addons[addon] || 0) + 1;
    },

    decrementAddon: (state, action) => {
      const addon = action.payload;
      if ((state.addons[addon] || 0) > 0) {
        state.addons[addon]--;
      }
    },

    setMealQuantity: (state, action) => {
      const { meal, quantity } = action.payload;
      state.meals[meal] = quantity;
    },
  },
});

export const {
  incrementRoom,
  decrementRoom,
  incrementAddon,
  decrementAddon,
  setMealQuantity,
} = conferenceSlice.actions;

export default conferenceSlice.reducer;

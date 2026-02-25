import {createSlice} from "@reduxjs/toolkit"

 

const initialState = {
  user: null,
};

const AuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    SetUsers(state, action) {
      console.log("REDUX USER SAVED 👉", action.payload);
      state.user = action.payload;
    },
    RemoveUser(state) {
      state.user = null;
    },
  },
});

export const { SetUsers, RemoveUser } = AuthSlice.actions;
export default AuthSlice.reducer;

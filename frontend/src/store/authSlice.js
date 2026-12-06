import { createSlice } from '@reduxjs/toolkit';

const savedUser = localStorage.getItem('user');
const savedToken = localStorage.getItem('token');

let parsedUser = null;
if (savedUser) {
  try {
    parsedUser = JSON.parse(savedUser);
  } catch {
    localStorage.removeItem('user');
  }
}

if (savedToken && !parsedUser) {
  localStorage.removeItem('token');
}

const initialState = {
  user: parsedUser,
  token: savedToken && parsedUser ? savedToken : null,
  isAuthenticated: !!savedToken && !!parsedUser,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess(state, action) {
      const { token, user } = action.payload;
      state.token = token;
      state.user = user;
      state.isAuthenticated = true;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    },
    logout(state) {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';

const store = configureStore({
<<<<<<< HEAD
  reducer: {
    auth: authReducer,
  },
=======
  reducer: { auth: authReducer },
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
});

export default store;

// src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import menuReducer from '../Feactures/menuslicer';
import aboutReducer from '../Feactures/aboutSlice';
import contactReducer from '../Feactures/contactSlice'; // ✅ Add this line
import cartReducer from '../Feactures/cartSlice';
import userReducer from '../Feactures/userSlice'; // ✅ Import userReducer

const store = configureStore({
  reducer: {
    menu: menuReducer,
    about: aboutReducer,
    contact: contactReducer,
    cart: cartReducer,
    user: userReducer, // ✅ Add userReducer to manage user state
  },
});

export default store;

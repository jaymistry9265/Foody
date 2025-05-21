import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// ------------------- Thunks -------------------

export const fetchCart = createAsyncThunk("cart/fetchCart", async (_, thunkAPI) => {
  try {
    const res = await axios.get("http://localhost:5000/cart", { withCredentials: true });
    return res.data?.items || [];
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to fetch cart");
  }
});

export const addToCartBackend = createAsyncThunk("cart/addToCartBackend", async (product, thunkAPI) => {
  try {
    const res = await axios.post("http://localhost:5000/cart/add", { product }, { withCredentials: true });
    return res.data.items;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to add item");
  }
});

export const increaseQuantity = createAsyncThunk("cart/increaseQuantity", async (itemId, thunkAPI) => {
  try {
    const res = await axios.put(`http://localhost:5000/cart/increase/${itemId}`, {}, { withCredentials: true });
    return res.data.items;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to increase quantity");
  }
});

export const decreaseQuantity = createAsyncThunk("cart/decreaseQuantity", async (itemId, thunkAPI) => {
  try {
    const res = await axios.put(`http://localhost:5000/cart/decrease/${itemId}`, {}, { withCredentials: true });
    return res.data.items;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to decrease quantity");
  }
});

export const removeFromCart = createAsyncThunk("cart/removeFromCart", async (itemId, thunkAPI) => {
  try {
    const res = await axios.delete(`http://localhost:5000/cart/remove/${itemId}`, { withCredentials: true });
    return res.data.items;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to remove item");
  }
});

export const clearCartBackend = createAsyncThunk("cart/clearCartBackend", async (_, thunkAPI) => {
  try {
    const res = await axios.delete("http://localhost:5000/cart/clear", { withCredentials: true });
    return res.data.items;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to clear cart");
  }
});

// ------------------- Helpers -------------------

const syncToLocalStorage = (items) => {
  localStorage.setItem("carts", JSON.stringify(items));
};

// ------------------- Slice -------------------

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearLocalCart: (state) => {
      state.cartItems = [];
      localStorage.removeItem("carts");
    },
    // cartSlice.js

clearCart: (state) => {
  state.cartItems = [];
},

  },
  extraReducers: (builder) => {
    builder
      // Fetch cart
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cartItems = action.payload;
        syncToLocalStorage(action.payload);
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add
      .addCase(addToCartBackend.fulfilled, (state, action) => {
        state.cartItems = action.payload;
        syncToLocalStorage(action.payload);
      })
      .addCase(addToCartBackend.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Increase
      .addCase(increaseQuantity.fulfilled, (state, action) => {
        state.cartItems = action.payload;
        syncToLocalStorage(action.payload);
      })
      .addCase(increaseQuantity.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Decrease
      .addCase(decreaseQuantity.fulfilled, (state, action) => {
        state.cartItems = action.payload;
        syncToLocalStorage(action.payload);
      })
      .addCase(decreaseQuantity.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Remove
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.cartItems = action.payload;
        syncToLocalStorage(action.payload);
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Clear
      .addCase(clearCartBackend.fulfilled, (state, action) => {
        state.cartItems = action.payload;
        syncToLocalStorage(action.payload);
      })
      .addCase(clearCartBackend.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});


// ------------------- Selectors -------------------

export const { clearLocalCart,clearCart } = cartSlice.actions;

export const selectCartItems = (state) => state.cart.cartItems;

export const selectCartTotals = (state) => {
  const items = state.cart.cartItems;
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + (item.product?.price || 0) * item.quantity, 0);
  const deliveryCharge = subtotal > 0 ? 40 : 0;
  const total = subtotal + deliveryCharge;
  return { totalItems, subtotal, deliveryCharge, total };
};

export default cartSlice.reducer;

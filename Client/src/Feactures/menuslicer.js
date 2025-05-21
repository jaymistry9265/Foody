import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Fetch Menu Items
export const fetchMenuItems = createAsyncThunk(
  'menu/fetchMenuItems',
  async () => {
    const response = await axios.get('http://localhost:5000/category/menuitem');
    return response.data;
  }
);

// Fetch Categories
export const fetchCategories = createAsyncThunk(
  'menu/fetchCategories',
  async () => {
    const response = await axios.get('http://localhost:5000/category');
    return response.data;
  }
);

// Slice
const menuSlice = createSlice({
  name: 'menu',
  initialState: {
    items: [],
    categories: [],
    quantities: {},
    selectedItem: null,
    isCategoryModalOpen: false,
    status: 'idle',             // for menu items
    categoriesStatus: 'idle',   // for categories
    error: null,
  },
  reducers: {
    setSelectedItem: (state, action) => {
      state.selectedItem = action.payload;
    },
    clearSelectedItem: (state) => {
      state.selectedItem = null;
    },
    openCategoryModal: (state) => {
      state.isCategoryModalOpen = true;
    },
    closeCategoryModal: (state) => {
      state.isCategoryModalOpen = false;
    },
    changeQuantity: (state, action) => {
      const { itemId, delta } = action.payload;
      const currentQty = state.quantities[itemId] || 0;
      state.quantities[itemId] = Math.max(currentQty + delta, 0);
    },
  },
  extraReducers: (builder) => {
    builder
      // Menu items
      .addCase(fetchMenuItems.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchMenuItems.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchMenuItems.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })

      // Categories
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesStatus = 'loading';
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesStatus = 'succeeded';
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.categoriesStatus = 'failed';
        state.error = action.error.message;
      });
  },
});

// Export Actions
export const {
  setSelectedItem,
  clearSelectedItem,
  openCategoryModal,
  closeCategoryModal,
  changeQuantity,
} = menuSlice.actions;

export default menuSlice.reducer;

import { createSlice } from '@reduxjs/toolkit';

let initialState = {
  user: null,
  loading: true,  // loading state to manage the initial check
};

try {
  const storedUser = localStorage.getItem('user');
  if (storedUser) {
    initialState.user = JSON.parse(storedUser);
  }
} catch (error) {
  console.error('Error parsing user data from localStorage:', error);
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload;
      localStorage.setItem('user', JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.user = null;
      localStorage.removeItem('user');
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem('user', JSON.stringify(state.user));
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  },
});

export const { loginSuccess, logout, updateUser, setLoading } = userSlice.actions;
export default userSlice.reducer;

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Better typing (replace 'unknown' with real user shape when possible)
interface User {
  id: string | number;
  name: string;
  email: string;
  role?: string;
  // ... other fields
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess(state, action: PayloadAction<{ user: User; token: string }>) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    },
    // Optional – if you still want it
    setLoginStatus(state, action: PayloadAction<boolean>) {
      state.isAuthenticated = action.payload;
      if (!action.payload) {
        state.user = null;
        state.token = null;
      }
      state.loading = false;
      state.error = null;
    },
  },
});

export const { loginSuccess, logout, setLoginStatus } = authSlice.actions;

export default authSlice.reducer;
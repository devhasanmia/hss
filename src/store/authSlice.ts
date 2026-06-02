import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface User {
  _id: string;
  name: string;
  phone: string;
  role: string;
}

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  user: User | null;
}

const getSafeLocalStorage = (key: string) => {
  const item = localStorage.getItem(key);
  if (!item || item === 'undefined' || item === 'null') return null;
  return item;
};

const getSafeUser = () => {
  const item = localStorage.getItem('user');
  if (!item || item === 'undefined' || item === 'null') return null;
  try {
    return JSON.parse(item);
  } catch (e) {
    return null;
  }
};

const initialState: AuthState = {
  token: getSafeLocalStorage('token'),
  refreshToken: getSafeLocalStorage('refreshToken'),
  user: getSafeUser(),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ accessToken: string; refreshToken: string; user: User }>
    ) => {
      state.token = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.user = action.payload.user;

      localStorage.setItem('token', action.payload.accessToken);
      localStorage.setItem('refreshToken', action.payload.refreshToken);
      localStorage.setItem('user', JSON.stringify(action.payload.user));
    },
    logout: (state) => {
      state.token = null;
      state.refreshToken = null;
      state.user = null;

      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;

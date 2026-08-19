import { createSlice } from '@reduxjs/toolkit'
import { getStoredAuthToken, getStoredAuthUser } from '../../auth/helpers'
import { fetchAuthProfile, loginUser, registerUser } from './effect'

const initialState = {
  authMode: 'login',
  error: null,
  isAuthenticated: Boolean(getStoredAuthToken()),
  status: 'idle',
  token: getStoredAuthToken(),
  user: getStoredAuthUser(),
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthState: () => ({
      ...initialState,
      error: null,
      isAuthenticated: false,
      status: 'idle',
      token: null,
      user: null,
    }),
    setAuthMode: (state, action) => {
      state.authMode = action.payload
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, setPending)
      .addCase(loginUser.fulfilled, setAuthenticated)
      .addCase(loginUser.rejected, setRejected)
      .addCase(registerUser.pending, setPending)
      .addCase(registerUser.fulfilled, setAuthenticated)
      .addCase(registerUser.rejected, setRejected)
      .addCase(fetchAuthProfile.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchAuthProfile.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload
      })
      .addCase(fetchAuthProfile.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
        state.isAuthenticated = false
        state.token = null
        state.user = null
      })
  },
})

function setPending(state) {
  state.status = 'loading'
  state.error = null
}

function setAuthenticated(state, action) {
  state.status = 'succeeded'
  state.error = null
  state.isAuthenticated = true
  state.token = action.payload.token
  state.user = action.payload.user
}

function setRejected(state, action) {
  state.status = 'failed'
  state.error = action.payload
  state.isAuthenticated = false
  state.token = null
  state.user = null
}

export const { clearAuthState, setAuthMode } = authSlice.actions

export const selectAuth = (state) => state.auth

export default authSlice.reducer

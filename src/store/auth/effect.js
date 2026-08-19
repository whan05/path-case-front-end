import { createAsyncThunk } from '@reduxjs/toolkit'
import { authRepository } from '../../auth/repositories'
import { clearAuthSession, persistAuthSession } from '../../auth/helpers'
import { getApiErrorMessage } from '../../helpers'

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const session = await authRepository.login(credentials)

      persistAuthSession(session)

      return session
    } catch (error) {
      clearAuthSession()
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (payload, { rejectWithValue }) => {
    try {
      const session = await authRepository.register(payload)

      persistAuthSession(session)

      return session
    } catch (error) {
      clearAuthSession()
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

export const fetchAuthProfile = createAsyncThunk(
  'auth/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      return await authRepository.getProfile()
    } catch (error) {
      clearAuthSession()
      return rejectWithValue(getApiErrorMessage(error))
    }
  },
)

export function logoutUser() {
  return (dispatch) => {
    clearAuthSession()
    dispatch({ type: 'auth/clearAuthState' })
  }
}

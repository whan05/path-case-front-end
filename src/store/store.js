import { configureStore } from '@reduxjs/toolkit'
import { authReducer } from './auth'
import { pathCaseReducer } from './path-case'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    pathCase: pathCaseReducer,
  },
})

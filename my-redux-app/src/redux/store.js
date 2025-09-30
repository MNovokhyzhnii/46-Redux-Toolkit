import { configureStore } from '@reduxjs/toolkit'
import exampleReducer from './slices/exampleSlice.js'

export const store = configureStore({
  reducer: {
    example: exampleReducer,
  },
})

// Types hint (JS JSDoc) for use in components:
/**
 * @typedef {ReturnType<typeof store.getState>} RootState
 * @typedef {typeof store.dispatch} AppDispatch
 */

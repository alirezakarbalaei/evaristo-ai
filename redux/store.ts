import { configureStore, Middleware } from '@reduxjs/toolkit'
import counterReducer from './features/counter/counterSlice'
import { apiSlice } from './services/apiSlice'
import { usersApi } from './services/users/usersApi'
import { setupListeners } from '@reduxjs/toolkit/query'
import logger from 'redux-logger'



export const store = configureStore({
  reducer: {
    counter: counterReducer,
    [apiSlice.reducerPath]:apiSlice.reducer,
  },
  middleware : (getDefaultMiddleware) => getDefaultMiddleware().concat([
    apiSlice.middleware,
    usersApi.middleware
  ])
})

setupListeners(store.dispatch)

export type AppStore = typeof store
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
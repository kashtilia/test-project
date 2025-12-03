import { configureStore } from '@reduxjs/toolkit'
import giftsReducer from '../features/gifts/giftsSlice'
import filtersReducer from '../features/gifts/filtersSlice'

export const store = configureStore({
    reducer: {
        gifts: giftsReducer,
        filters: filtersReducer,
    },
})
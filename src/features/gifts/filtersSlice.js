import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    holiday: 'all',
    priority: 'all',
    purchased: 'all',
    sortBy: 'createdAt',
    searchQuery: '',
}

const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setHolidayFilter: (state, action) => {
            state.holiday = action.payload
        },
        setPriorityFilter: (state, action) => {
            state.priority = action.payload
        },
        setPurchasedFilter: (state, action) => {
            state.purchased = action.payload
        },
        setSortBy: (state, action) => {
            state.sortBy = action.payload
        },
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload
        },
        resetFilters: (state) => {
            return initialState
        },
    },
})

export const {
    setHolidayFilter,
    setPriorityFilter,
    setPurchasedFilter,
    setSortBy,
    setSearchQuery,
    resetFilters,
} = filtersSlice.actions

export default filtersSlice.reducer

// Селекторы
export const selectFilters = (state) => state.filters
export const selectFilteredGifts = (state) => {
    const { items } = state.gifts
    const { holiday, priority, purchased, sortBy, searchQuery } = state.filters

    return items
        .filter(gift => {
            // Фильтр по празднику
            if (holiday !== 'all' && gift.holiday !== holiday) return false

            // Фильтр по приоритету
            if (priority !== 'all' && gift.priority !== priority) return false

            // Фильтр по статусу покупки
            if (purchased === 'purchased' && !gift.purchased) return false
            if (purchased === 'notPurchased' && gift.purchased) return false

            // Поиск по названию и описанию
            if (searchQuery) {
                const query = searchQuery.toLowerCase()
                return (
                    gift.name.toLowerCase().includes(query) ||
                    gift.description.toLowerCase().includes(query) ||
                    gift.category.toLowerCase().includes(query)
                )
            }

            return true
        })
        .sort((a, b) => {
            // Сортировка
            switch (sortBy) {
                case 'priceHigh':
                    return b.price - a.price
                case 'priceLow':
                    return a.price - b.price
                case 'name':
                    return a.name.localeCompare(b.name)
                case 'priority':
                    const priorityOrder = { high: 3, medium: 2, low: 1 }
                    return priorityOrder[b.priority] - priorityOrder[a.priority]
                default:
                    return new Date(b.createdAt) - new Date(a.createdAt)
            }
        })
}
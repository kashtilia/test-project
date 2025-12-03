import { createSlice } from '@reduxjs/toolkit'
import { v4 as uuidv4 } from 'uuid'

const initialState = {
    items: [
        {
            id: uuidv4(),
            name: 'Новая книга',
            description: 'Последний роман любимого автора',
            price: 1500,
            priority: 'high',
            holiday: 'Новый год',
            purchased: false,
            category: 'Книги',
            createdAt: new Date().toISOString(),
        },
        {
            id: uuidv4(),
            name: 'Наушники',
            description: 'Беспроводные наушники с шумоподавлением',
            price: 8000,
            priority: 'medium',
            holiday: 'День рождения',
            purchased: true,
            category: 'Электроника',
            createdAt: new Date().toISOString(),
        },
        {
            id: uuidv4(),
            name: 'Фитнес-браслет',
            description: 'Смарт-часы для отслеживания активности',
            price: 3500,
            priority: 'low',
            holiday: 'Новый год',
            purchased: false,
            category: 'Гаджеты',
            createdAt: new Date().toISOString(),
        },
    ],
    loading: false,
    error: null,
}

const giftsSlice = createSlice({
    name: 'gifts',
    initialState,
    reducers: {
        addGift: (state, action) => {
            state.items.push({
                id: uuidv4(),
                ...action.payload,
                createdAt: new Date().toISOString(),
                purchased: false,
            })
        },
        removeGift: (state, action) => {
            state.items = state.items.filter(gift => gift.id !== action.payload)
        },
        togglePurchased: (state, action) => {
            const gift = state.items.find(gift => gift.id === action.payload)
            if (gift) {
                gift.purchased = !gift.purchased
            }
        },
        updateGift: (state, action) => {
            const index = state.items.findIndex(gift => gift.id === action.payload.id)
            if (index !== -1) {
                state.items[index] = { ...state.items[index], ...action.payload.updates }
            }
        },
        clearAllGifts: (state) => {
            state.items = []
        },
        markAllAsPurchased: (state) => {
            state.items.forEach(gift => {
                gift.purchased = true
            })
        },
    },
})

export const {
    addGift,
    removeGift,
    togglePurchased,
    updateGift,
    clearAllGifts,
    markAllAsPurchased,
} = giftsSlice.actions

export default giftsSlice.reducer

// Селекторы
export const selectAllGifts = (state) => state.gifts.items
export const selectPurchasedGifts = (state) =>
    state.gifts.items.filter(gift => gift.purchased)
export const selectNotPurchasedGifts = (state) =>
    state.gifts.items.filter(gift => !gift.purchased)
export const selectTotalCost = (state) =>
    state.gifts.items.reduce((total, gift) => total + gift.price, 0)
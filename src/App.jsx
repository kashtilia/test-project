import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navigation from './components/Navigation'
import HomePage from './pages/HomePage'
import AddGiftPage from './pages/AddGiftPage'
import HolidayPage from './pages/HolidayPage'
import PageAnimationWrapper from './components/Animation/PageAnimationWrapper.jsx'
import './App.css'

function App() {
    const location = useLocation()

    return (
        <div className="app">
            <header className="app-header">
                <h1>WishList Service</h1>
                <p>Создай свой список подарков для любого праздника!</p>
            </header>

            <Navigation />

            <main className="app-main">
                <AnimatePresence mode="wait">
                    <Routes location={location} key={location.pathname}>

                        <Route
                            path="/"
                            element={
                                <PageAnimationWrapper>
                                    <HomePage />
                                </PageAnimationWrapper>
                            }
                        />

                        <Route
                            path="/add"
                            element={
                                <PageAnimationWrapper>
                                    <AddGiftPage />
                                </PageAnimationWrapper>
                            }
                        />

                        <Route
                            path="/holiday/:holidayName"
                            element={
                                <PageAnimationWrapper>
                                    <HolidayPage />
                                </PageAnimationWrapper>
                            }
                        />

                        <Route
                            path="/purchased"
                            element={
                                <PageAnimationWrapper>
                                    <HomePage showPurchased />
                                </PageAnimationWrapper>
                            }
                        />

                    </Routes>
                </AnimatePresence>
            </main>

            <footer className="app-footer">
                <p>© 2025 WishList Service. Все права на желания защищены!</p>
            </footer>
        </div>
    )
}

export default App

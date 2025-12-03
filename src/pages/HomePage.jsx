import React from 'react'
import { useSelector } from 'react-redux'
import FilterBar from '../components/FilterBar'
import GiftItem from '../components/GiftItem'
import Statistics from '../components/Statistics'
import { selectFilteredGifts } from '../features/gifts/filtersSlice'

const HomePage = () => {
    const filteredGifts = useSelector(selectFilteredGifts)

    return (
        <div className="home-page">
            <Statistics />

            <FilterBar />

            <div className="gift-list-container">
                <h2>Список желаний</h2>
                {filteredGifts.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem', color: '#718096' }}>
                        <h3>Список пуст</h3>
                        <p>Добавьте свой первый подарок в список желаний!</p>
                    </div>
                ) : (
                    <div className="gift-list">
                        {filteredGifts.map(gift => (
                            <GiftItem key={gift.id} gift={gift} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default HomePage
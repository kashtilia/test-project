import React from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import GiftItem from '../components/GiftItem'
import { selectAllGifts } from '../features/gifts/giftsSlice'
import { FaGift } from 'react-icons/fa'

const HolidayPage = () => {
    const { holidayName } = useParams()
    const allGifts = useSelector(selectAllGifts)

    const holidayGifts = allGifts.filter(gift => gift.holiday === holidayName)
    const totalCost = holidayGifts.reduce((sum, gift) => sum + gift.price, 0)
    const purchasedCount = holidayGifts.filter(g => g.purchased).length

    return (
        <div className="holiday-page">
            <div className="holiday-header">
                <h2><FaGift style={{ marginRight: '10px' }} />{holidayName}</h2>
                <div className="holiday-stats">
                    <span>Подарков: {holidayGifts.length}</span>
                    <span>Куплено: {purchasedCount}</span>
                    <span>Общая стоимость: {totalCost} ₽</span>
                </div>
            </div>

            <div className="gift-list-container">
                {holidayGifts.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem', color: '#718096' }}>
                        <h3>Нет подарков для этого праздника</h3>
                        <p>Добавьте подарки для {holidayName}!</p>
                    </div>
                ) : (
                    <div className="gift-list">
                        {holidayGifts.map(gift => (
                            <GiftItem key={gift.id} gift={gift} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default HolidayPage
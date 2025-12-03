import React from 'react'
import { useSelector } from 'react-redux'
import {
    selectAllGifts,
    selectPurchasedGifts,
    selectTotalCost,
    selectNotPurchasedGifts
} from '../features/gifts/giftsSlice'
import { FaGift, FaCheck, FaClock, FaMoneyBillWave } from 'react-icons/fa'

const Statistics = () => {
    const allGifts = useSelector(selectAllGifts)
    const purchasedGifts = useSelector(selectPurchasedGifts)
    const notPurchasedGifts = useSelector(selectNotPurchasedGifts)
    const totalCost = useSelector(selectTotalCost)
    const purchasedCost = purchasedGifts.reduce((sum, gift) => sum + gift.price, 0)

    // Распределение по приоритетам
    const priorityStats = {
        high: allGifts.filter(g => g.priority === 'high').length,
        medium: allGifts.filter(g => g.priority === 'medium').length,
        low: allGifts.filter(g => g.priority === 'low').length,
    }

    // Распределение по праздникам
    const holidayStats = allGifts.reduce((acc, gift) => {
        acc[gift.holiday] = (acc[gift.holiday] || 0) + 1
        return acc
    }, {})

    return (
        <div className="stats-container">
            <div className="stat-card">
                <FaGift size={24} color="#667eea" />
                <div className="stat-value">{allGifts.length}</div>
                <div className="stat-label">Всего подарков</div>
            </div>

            <div className="stat-card">
                <FaCheck size={24} color="#48bb78" />
                <div className="stat-value">{purchasedGifts.length}</div>
                <div className="stat-label">Куплено</div>
                <small>{Math.round((purchasedGifts.length / allGifts.length) * 100) || 0}%</small>
            </div>

            <div className="stat-card">
                <FaClock size={24} color="#ed8936" />
                <div className="stat-value">{notPurchasedGifts.length}</div>
                <div className="stat-label">Осталось купить</div>
            </div>

            <div className="stat-card">
                <FaMoneyBillWave size={24} color="#9f7aea" />
                <div className="stat-value">{totalCost} ₽</div>
                <div className="stat-label">Общая стоимость</div>
                <small>Потрачено: {purchasedCost} ₽</small>
            </div>

            <div className="stat-card">
                <h4>По приоритетам</h4>
                <div style={{ marginTop: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
            <span className="priority-badge priority-high" style={{ marginRight: '10px' }}>
              Высокий
            </span>
                        <span>{priorityStats.high}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
            <span className="priority-badge priority-medium" style={{ marginRight: '10px' }}>
              Средний
            </span>
                        <span>{priorityStats.medium}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
            <span className="priority-badge priority-low" style={{ marginRight: '10px' }}>
              Низкий
            </span>
                        <span>{priorityStats.low}</span>
                    </div>
                </div>
            </div>

            <div className="stat-card">
                <h4>По праздникам</h4>
                <div style={{ marginTop: '10px' }}>
                    {Object.entries(holidayStats).map(([holiday, count]) => (
                        <div key={holiday} style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
                            <span>{holiday}:</span>
                            <span>{count}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Statistics
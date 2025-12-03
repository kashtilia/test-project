import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectAllGifts, selectPurchasedGifts } from '../features/gifts/giftsSlice'
import { FaHome, FaPlus, FaGift, FaCheckCircle, FaBirthdayCake } from 'react-icons/fa'

const Navigation = () => {
    const allGifts = useSelector(selectAllGifts)
    const purchasedGifts = useSelector(selectPurchasedGifts)

    // Получаем уникальные праздники
    const holidays = [...new Set(allGifts.map(gift => gift.holiday))]

    return (
        <nav className="navigation">
            <ul className="nav-list">
                <li>
                    <NavLink to="/" className="nav-link">
                        <FaHome style={{ marginRight: '8px' }} />
                        Все подарки ({allGifts.length})
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/add" className="nav-link">
                        <FaPlus style={{ marginRight: '8px' }} />
                        Добавить подарок
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/purchased" className="nav-link">
                        <FaCheckCircle style={{ marginRight: '8px' }} />
                        Куплено ({purchasedGifts.length})
                    </NavLink>
                </li>

                {holidays.map(holiday => (
                    <li key={holiday}>
                        <NavLink to={`/holiday/${holiday}`} className="nav-link">
                            <FaGift style={{ marginRight: '8px' }} />
                            {holiday} ({allGifts.filter(g => g.holiday === holiday).length})
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Navigation
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
    setHolidayFilter,
    setPriorityFilter,
    setPurchasedFilter,
    setSortBy,
    setSearchQuery,
    resetFilters,
    selectFilters,
} from '../features/gifts/filtersSlice'
import { selectAllGifts } from '../features/gifts/giftsSlice'
import { FaFilter, FaSearch, FaSort, FaUndo } from 'react-icons/fa'

const FilterBar = () => {
    const dispatch = useDispatch()
    const filters = useSelector(selectFilters)
    const allGifts = useSelector(selectAllGifts)

    // Получаем уникальные праздники для фильтра
    const holidays = ['all', ...new Set(allGifts.map(gift => gift.holiday))]

    return (
        <div className="filter-bar">
            <div className="search-box">
                <div style={{ position: 'relative' }}>
                    <FaSearch style={{
                        position: 'absolute',
                        left: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: '#718096'
                    }} />
                    <input
                        type="text"
                        placeholder="Поиск подарков..."
                        value={filters.searchQuery}
                        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                        className="form-control"
                        style={{ paddingLeft: '40px' }}
                    />
                </div>
            </div>

            <div className="filter-group">
                <FaFilter />
                <select
                    value={filters.holiday}
                    onChange={(e) => dispatch(setHolidayFilter(e.target.value))}
                    className="form-control"
                >
                    {holidays.map(holiday => (
                        <option key={holiday} value={holiday}>
                            {holiday === 'all' ? 'Все праздники' : holiday}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filter-group">
                <label>Приоритет:</label>
                <select
                    value={filters.priority}
                    onChange={(e) => dispatch(setPriorityFilter(e.target.value))}
                    className="form-control"
                >
                    <option value="all">Все</option>
                    <option value="high">Высокий</option>
                    <option value="medium">Средний</option>
                    <option value="low">Низкий</option>
                </select>
            </div>

            <div className="filter-group">
                <label>Статус:</label>
                <select
                    value={filters.purchased}
                    onChange={(e) => dispatch(setPurchasedFilter(e.target.value))}
                    className="form-control"
                >
                    <option value="all">Все</option>
                    <option value="purchased">Купленные</option>
                    <option value="notPurchased">Не купленные</option>
                </select>
            </div>

            <div className="filter-group">
                <FaSort />
                <select
                    value={filters.sortBy}
                    onChange={(e) => dispatch(setSortBy(e.target.value))}
                    className="form-control"
                >
                    <option value="createdAt">По дате добавления</option>
                    <option value="priceHigh">По цене (дорогие)</option>
                    <option value="priceLow">По цене (дешевые)</option>
                    <option value="priority">По приоритету</option>
                    <option value="name">По названию</option>
                </select>
            </div>

            <button
                className="btn btn-secondary"
                onClick={() => dispatch(resetFilters())}
                title="Сбросить фильтры"
            >
                <FaUndo />
            </button>
        </div>
    )
}

export default FilterBar
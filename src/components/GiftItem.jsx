import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { removeGift, togglePurchased, updateGift } from '../features/gifts/giftsSlice'
import { FaTrash, FaEdit, FaCheck, FaTimes, FaDollarSign, FaCalendar, FaTag } from 'react-icons/fa'

const GiftItem = ({ gift }) => {
    const dispatch = useDispatch()
    const [isEditing, setIsEditing] = useState(false)
    const [editForm, setEditForm] = useState(gift)

    const handleSave = () => {
        dispatch(updateGift({
            id: gift.id,
            updates: editForm
        }))
        setIsEditing(false)
    }

    const priorityColors = {
        high: 'priority-high',
        medium: 'priority-medium',
        low: 'priority-low'
    }

    return (
        <div className={`gift-item ${gift.purchased ? 'purchased' : ''}`}>
            <div className="gift-check">
                <button
                    className={`btn ${gift.purchased ? 'btn-success' : 'btn-outline'}`}
                    onClick={() => dispatch(togglePurchased(gift.id))}
                    title={gift.purchased ? 'Отметить как некупленное' : 'Отметить как купленное'}
                >
                    {gift.purchased ? <FaCheck /> : <FaTimes />}
                </button>
            </div>

            <div className="gift-info">
                {isEditing ? (
                    <div className="edit-form">
                        <input
                            type="text"
                            value={editForm.name}
                            onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                            className="form-control"
                            placeholder="Название"
                        />
                        <textarea
                            value={editForm.description}
                            onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                            className="form-control"
                            placeholder="Описание"
                            rows="3"
                        />
                        <div className="form-row">
                            <input
                                type="number"
                                value={editForm.price}
                                onChange={(e) => setEditForm({...editForm, price: parseInt(e.target.value) || 0})}
                                className="form-control"
                                placeholder="Цена"
                            />
                            <select
                                value={editForm.priority}
                                onChange={(e) => setEditForm({...editForm, priority: e.target.value})}
                                className="form-control"
                            >
                                <option value="high">Высокий</option>
                                <option value="medium">Средний</option>
                                <option value="low">Низкий</option>
                            </select>
                        </div>
                        <div className="form-actions">
                            <button className="btn btn-primary" onClick={handleSave}>
                                Сохранить
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={() => {
                                    setIsEditing(false)
                                    setEditForm(gift)
                                }}
                            >
                                Отмена
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <h3 className="gift-name">{gift.name}</h3>
                        <p className="gift-description">{gift.description}</p>
                        <div className="gift-meta">
              <span className="gift-meta-item">
                <FaDollarSign />
                  {gift.price} ₽
              </span>
                            <span className="gift-meta-item">
                <FaCalendar />
                                {gift.holiday}
              </span>
                            <span className={`priority-badge ${priorityColors[gift.priority]}`}>
                {gift.priority === 'high' ? 'Высокий' :
                    gift.priority === 'medium' ? 'Средний' : 'Низкий'}
              </span>
                            {gift.category && (
                                <span className="gift-meta-item">
                  <FaTag />
                                    {gift.category}
                </span>
                            )}
                        </div>
                    </>
                )}
            </div>

            <div className="gift-actions">
                {!isEditing && (
                    <>
                        <button
                            className="btn btn-outline"
                            onClick={() => setIsEditing(true)}
                            title="Редактировать"
                        >
                            <FaEdit />
                        </button>
                        <button
                            className="btn btn-danger"
                            onClick={() => dispatch(removeGift(gift.id))}
                            title="Удалить"
                        >
                            <FaTrash />
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}

export default GiftItem
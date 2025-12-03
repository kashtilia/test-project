import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addGift } from '../features/gifts/giftsSlice'
import { FaGift, FaDollarSign, FaCalendar, FaTag } from 'react-icons/fa'

const AddGiftForm = () => {
    const dispatch = useDispatch()
    const [form, setForm] = useState({
        name: '',
        description: '',
        price: '',
        priority: 'medium',
        holiday: 'Новый год',
        category: ''
    })

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!form.name.trim()) {
            alert('Введите название подарка')
            return
        }

        const newGift = {
            name: form.name,
            description: form.description,
            price: parseInt(form.price) || 0,
            priority: form.priority,
            holiday: form.holiday,
            category: form.category,
        }

        dispatch(addGift(newGift))

        // Сброс формы
        setForm({
            name: '',
            description: '',
            price: '',
            priority: 'medium',
            holiday: 'Новый год',
            category: ''
        })

        alert('Подарок добавлен в список!')
    }

    return (
        <form onSubmit={handleSubmit} className="add-form">
            <h2><FaGift style={{ marginRight: '10px' }} />Добавить новый подарок</h2>

            <div className="form-group">
                <label htmlFor="name">Название подарка *</label>
                <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({...form, name: e.target.value})}
                    className="form-control"
                    placeholder="Например, Наушники беспроводные"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="description">Описание</label>
                <textarea
                    id="description"
                    value={form.description}
                    onChange={(e) => setForm({...form, description: e.target.value})}
                    className="form-control"
                    placeholder="Подробное описание подарка, модель, цвет и т.д."
                    rows="3"
                />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="price"><FaDollarSign /> Цена (₽)</label>
                    <input
                        id="price"
                        type="number"
                        value={form.price}
                        onChange={(e) => setForm({...form, price: e.target.value})}
                        className="form-control"
                        placeholder="0"
                        min="0"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="priority">Приоритет</label>
                    <select
                        id="priority"
                        value={form.priority}
                        onChange={(e) => setForm({...form, priority: e.target.value})}
                        className="form-control"
                    >
                        <option value="high">Высокий</option>
                        <option value="medium">Средний</option>
                        <option value="low">Низкий</option>
                    </select>
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="holiday"><FaCalendar /> Праздник</label>
                    <select
                        id="holiday"
                        value={form.holiday}
                        onChange={(e) => setForm({...form, holiday: e.target.value})}
                        className="form-control"
                    >
                        <option value="Новый год">Новый год</option>
                        <option value="День рождения">День рождения</option>
                        <option value="8 Марта">8 Марта</option>
                        <option value="23 Февраля">23 Февраля</option>
                        <option value="День святого Валентина">День святого Валентина</option>
                        <option value="Рождество">Рождество</option>
                        <option value="Другое">Другое</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="category"><FaTag /> Категория</label>
                    <select
                        id="category"
                        value={form.category}
                        onChange={(e) => setForm({...form, category: e.target.value})}
                        className="form-control"
                    >
                        <option value="">Выберите категорию</option>
                        <option value="Электроника">Электроника</option>
                        <option value="Книги">Книги</option>
                        <option value="Одежда">Одежда</option>
                        <option value="Косметика">Косметика</option>
                        <option value="Игрушки">Игрушки</option>
                        <option value="Спорт">Спорт</option>
                        <option value="Путешествия">Путешествия</option>
                        <option value="Другое">Другое</option>
                    </select>
                </div>
            </div>

            <button type="submit" className="btn btn-primary">
                Добавить в список желаний
            </button>
        </form>
    )
}

export default AddGiftForm
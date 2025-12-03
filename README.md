# JavaScript - Уровень 7 - Redux и react-router
## На примере проекта WishList

### Что мы создали?
WishList Service - это Single Page Application (SPA) для управления списком подарков. Приложение демонстрирует:
* **Redux** для управления состоянием
* **React Router** для навигации между страницами
* **Модульную архитектуру** React компонентов

### Сторонние компоненты и их подключение
Сторонние компоненты - это готовые библиотеки и пакеты, которые мы устанавливаем через npm/yarn для расширения функционала нашего приложения.
```javascript
// package.json - наши зависимости
"dependencies": {
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-redux": "^8.0.5",          // Связь React и Redux
  "@reduxjs/toolkit": "^1.9.5",     // Современный Redux
  "react-router-dom": "^6.14.2",    // Маршрутизация
  "react-icons": "^4.10.1",         // Иконки
  "uuid": "^9.0.0"                  // Генерация ID
}
```
**Как подключать:**
```bash
# Установка библиотек
npm install react-redux @reduxjs/toolkit react-router-dom

# Импорт в коде
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
```

### Работа с компонентами в React
Компоненты - это строительные блоки React-приложения. Они бывают:
* **Функциональные** (современные, с хуками)
* **Классовые** (устаревшие)
```javascript
// src/components/GiftItem.jsx - Функциональный компонент
const GiftItem = ({ gift }) => {
  // 1. Props (свойства) - данные от родителя
  // 2. Hooks (хуки) - useState, useEffect
  // 3. JSX - разметка
  
  return (
    <div className="gift-item">
      <h3>{gift.name}</h3>
      {/* Детали подарка */}
    </div>
  );
};
```
**Иерархия компонентов в WishList:**
```text
App (корневой)
├── Navigation (навигация)
├── HomePage (главная)
│   ├── Statistics (статистика)
│   ├── FilterBar (фильтры)
│   └── GiftList (список)
│       └── GiftItem (элемент)
└── AddGiftPage (форма)
    └── AddGiftForm
```

### Redux - Управление состоянием
**Зачем нужен Redux?**

**Проблема:** В сложных приложениях состояние разбросано по компонентам, сложно синхронизировать.
**Решение:** Redux хранит ВСЕ состояние в одном месте (Store).

**Поток данных в Redux (Data Flow):**
```text
Action → Dispatch → Reducer → Store → View → User → Action...
```
**В WishList это выглядит так:**
1. Пользователь добавляет подарок → ```dispatch(addGift(gift))```
2. Redux вызывает reducer → ```giftsSlice.reducer```
3. Состояние обновляется → ```store.gifts.items.push(gift)```
4. Компоненты перерисовываются с новыми данными

### Действия (Actions)
Action - это объект, который описывает что произошло. Обязательное поле: ```type.```
```javascript
// src/features/gifts/giftsSlice.js
const giftsSlice = createSlice({
  name: 'gifts',
  reducers: {
    // Автоматически создает actions:
    // { type: 'gifts/addGift', payload: giftData }
    addGift: (state, action) => {
      state.items.push(action.payload);
    },
    // Action creator: addGift(giftData)
  },
});

// Использование в компоненте:
dispatch(addGift({
  name: 'Новая книга',
  price: 1500
}));
```
**Созданные Actions в WishList:**
* ```addGift``` - добавить подарок
* ```removeGift``` - удалить подарок
* ```togglePurchased``` - изменить статус
* ```updateGift``` - обновить данные
* ```setHolidayFilter``` - фильтр по празднику

### Редукторы/Редьюсеры (Reducers)
Reducer - чистая функция, которая принимает предыдущее состояние и action, возвращает новое состояние.

**Правила редьюсеров:**
1. Не изменяют существующее состояние, создают новое
2. Не создают побочные эффекты
3. Не вызывают недетерминированные функции

```javascript
// Редьюсер для фильтров (чистая функция)
const filtersReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'filters/setHolidayFilter':
      // ВОЗВРАЩАЕМ новое состояние
      return {
        ...state,                // Копируем старое состояние
        holiday: action.payload  // Обновляем только поле
      };
    default:
      return state;  // Если action не найден, возвращаем состояние без изменений
  }
};
```
**Редьюсеры в WishList:**
* ```giftsSlice``` - управление списком подарков
* ```filtersSlice``` - управление фильтрами

### Хранилище (Store)

Store - единый источник истины (single source of truth), содержит все состояние приложения.

```javascript
// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import giftsReducer from '../features/gifts/giftsSlice';
import filtersReducer from '../features/gifts/filtersSlice';

export const store = configureStore({
  reducer: {
    gifts: giftsReducer,    // Состояние подарков
    filters: filtersReducer // Состояние фильтров
  },
  // Redux DevTools включены по умолчанию
});
```
**Структура Store в WishList:**
```javascript
{
  gifts: {
    items: [...],      // Массив подарков
    loading: false,    // Флаг загрузки
    error: null        // Ошибки
  },
  filters: {
    holiday: 'all',    // Текущий фильтр
    priority: 'all',
    purchased: 'all',
    searchQuery: ''    // Поисковый запрос
  }
}
```
**Подключение Store к React:**
```javascript
// src/main.jsx
import { Provider } from 'react-redux';
import { store } from './app/store';

<Provider store={store}>
  <App />
</Provider>
```

### Поток данных в WishList
**Односторонний поток данных:**
```javascript
// 1. Инициализация
const initialState = { items: [] };

// 2. Пользовательское действие
const handleAddGift = () => {
  // 3. Диспатч Action
  dispatch(addGift({
    name: 'Подарок',
    price: 1000
  }));
};

// 4. Reducer обрабатывает Action
function giftsReducer(state = initialState, action) {
  if (action.type === 'gifts/addGift') {
    return {
      ...state,
      items: [...state.items, action.payload]
    };
  }
  return state;
}

// 5. Store обновляется
// 6. Компоненты получают новые props
const GiftList = () => {
  const gifts = useSelector(state => state.gifts.items);
  return gifts.map(gift => <GiftItem key={gift.id} gift={gift} />);
};
```
**Визуализация потока:**
```text
[Компонент] → [Action] → [Reducer] → [Store] → [Компонент]
    ↑                                          ↓
    └──────────────────────────────────────────┘
```

### Маршрутизация в React

Маршрутизация в React позволяет создавать SPA (Single Page Application) с разными "страницами" без перезагрузки.

```bash
npm install react-router-dom
```

**Маршрутизация в WishList**
```javascript
// src/App.jsx
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add" element={<AddGiftPage />} />
        <Route path="/holiday/:holidayName" element={<HolidayPage />} />
        <Route path="/purchased" element={<HomePage showPurchased={true} />} />
      </Routes>
    </BrowserRouter>
  );
}
```

**Маршруты:**
* ```/``` - главная страница
* ```/add``` - страница добавления
* ```/holiday/:holidayName``` - динамический маршрут
* ```/purchased - страница``` купленных подарков

### react-router-dom: Основные компоненты
#### 1. BrowserRouter
Обертка для всего приложения, использует **HTML5 History API**.
#### 2. Routes и Route
Определяют какие компоненты рендерить по каким путям.
#### 3. Link и NavLink
Навигационные ссылки без перезагрузки страницы.

```javascript
// src/components/Navigation.jsx
import { NavLink } from 'react-router-dom';

<NavLink 
  to="/"
  className={({ isActive }) => 
    isActive ? 'nav-link active' : 'nav-link'
  }
>
  Все подарки
</NavLink>
```

#### 4. useParams, useNavigate, useLocation
Хуки для работы с маршрутизацией.
```javascript
// src/pages/HolidayPage.jsx
import { useParams } from 'react-router-dom';

const HolidayPage = () => {
  const { holidayName } = useParams(); // Получаем параметр из URL
  
  // holidayName = 'Новый год' если URL: /holiday/Новый%20год
};
```
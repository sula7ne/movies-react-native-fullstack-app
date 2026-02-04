# Movie App

## Установка и запуск

### 1. Клонируем репозиторий
```bash
git clone https://github.com/sula7ne/movies-react-native-fullstack-app.git
```

### 2. Установка зависимостей
```bash
# Клиент
cd ./client
npm install

# Сервер
cd ./server
npm install
```

### 3. Prisma
```bash
cd ./server
npx prisma generate
npx prisma migrate dev
npx prisma db seed
```

### 4. Запуск
```bash
# Клиент
cd ./client
npm run dev

# Сервер
cd ./server
npm run dev
```





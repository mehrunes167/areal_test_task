Инструкция по запуску:
1) Создать пустую бд в PostgreSQL
2) Перейти в backend, установить зависимости:
   npm install
3) Создать файл .env на основе .env.example(заполнить пароль бд и название)
4) Выполнить миграции и заполнить бд сидами
   npx sequelize-cli db:migrate
   npx sequelize-cli db:seed:all
5) Запустить сервер
   npm run dev
6) Перейти во frontend, установить зависимости:
   npm install
7) Запустить приложение
   npm run dev
Приложение откроется по адресу http://localhost:5173

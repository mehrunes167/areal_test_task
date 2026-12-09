Инструкция по запуску:
1) Создать пустую бд в PostgreSQL
2) Перейти в backend, установить зависимости:<br>
   npm install
4) Создать файл .env на основе .env.example(заполнить пароль бд и название)
5) Выполнить миграции и заполнить бд сидами<br>
   npx sequelize-cli db:migrate<br>
   npx sequelize-cli db:seed:all
6) Запустить сервер<br>
   npm run dev
7) Перейти во frontend, установить зависимости:<br>
   npm install
8) Запустить приложение<br>
   npm run dev
Приложение откроется по адресу http://localhost:5173

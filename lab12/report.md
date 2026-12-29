# Звіт, лабораторна 12

Виконав: ПІБ, група
GitHub:
Render:

## Скриншоти (папка screenshots)
- /health
- /api/sensors
- /api/sensors/search
- /api/sensors/statistics/summary, by-location, by-status, low-battery, top-noise
- документи в Atlas (Browse Collections)

## Контрольні запитання
1. Дані зберігає MongoDB Atlas, окремо від процесу Node.js.
2. Запити прийдуть до готовності бази: операції чекатимуть у буфері Mongoose і можуть завершитися помилкою.
3. Schema описує поля й правила, Model (Sensor) виконує запити, Document є одним записом.
4. _id тепер ObjectId, число не є коректним ObjectId.
5. Перевірити формат isObjectIdOrHexString (інакше 400); якщо findById повернув null, то 404.
6. $match відбирає документи, $group об'єднує їх і рахує значення.
7. $cond повертає 1 або 0, а $sum додає ці значення.
8. $project вибирає, прибирає або перейменовує поля.
9. Спочатку $sort, потім $limit дає найбільші значення всієї вибірки; навпаки сортується лише випадкова частина.
10. $facet має дві гілки: data ($skip, $limit) і metadata ($count).
11. У плані є стадія COLLSCAN (скан колекції) або IXSCAN (скан індексу).
12. URI містить пароль. На Render його задають у вкладці Environment.

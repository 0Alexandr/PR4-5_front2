const express = require('express');
const { nanoid } = require('nanoid');
const cors = require('cors');

// Подключаем Swagger
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const app = express();
const port = 3000;

let products = [
    { id: nanoid(6), name: 'iPhone 16 Pro', category: 'Смартфоны', desc: 'Флагман Apple с камерой 48 МП и процессором A18 Pro', price: 88000, stock: 12, rating: 4.9, img: '/images/iPhone16Pro.jpg' },
    { id: nanoid(6), name: 'iPhone 16', category: 'Смартфоны', desc: 'Базовая модель с отличным соотношением цена/качество', price: 68000, stock: 25, rating: 4.7, img: '/images/iPhone16.jpg' },
    { id: nanoid(6), name: 'iPhone 16e', category: 'Смартфоны', desc: 'Компактный и доступный смартфон от Apple', price: 54000, stock: 30, rating: 4.5, img: '/images/iPhone16e.jpg' },
    { id: nanoid(6), name: 'Samsung Galaxy S25', category: 'Смартфоны', desc: 'Флагман Samsung с чипом Snapdragon 8 Elite', price: 85000, stock: 18, rating: 4.8, img: '/images/SamsungS25.png' },
    { id: nanoid(6), name: 'MacBook Air M3', category: 'Ноутбуки', desc: 'Тонкий и лёгкий ноутбук с чипом Apple M3', price: 120000, stock: 8, rating: 4.9, img: '/images/MacBookAirM3.jpg' },
    { id: nanoid(6), name: 'MacBook Pro M4', category: 'Ноутбуки', desc: 'Профессиональный ноутбук для работы с медиа', price: 180000, stock: 5, rating: 5.0, img: '/images/MacBookProM4.jpg' },
    { id: nanoid(6), name: 'iPad Pro 13"', category: 'Планшеты', desc: 'Планшет с OLED-экраном и чипом M4', price: 110000, stock: 10, rating: 4.8, img: '/images/iPadPro13.jpg' },
    { id: nanoid(6), name: 'AirPods Pro 2', category: 'Аксессуары', desc: 'Беспроводные наушники с активным шумоподавлением', price: 22000, stock: 40, rating: 4.7, img: '/images/AirPodsPro2.jpg' },
    { id: nanoid(6), name: 'Apple Watch Ultra 2', category: 'Умные часы', desc: 'Премиальные смарт-часы для экстремального спорта', price: 65000, stock: 7, rating: 4.8, img: '/images/WatchUltra2.png' },
    { id: nanoid(6), name: 'Samsung Galaxy Tab S10', category: 'Планшеты', desc: 'Android-планшет с AMOLED-экраном 12.4"', price: 75000, stock: 14, rating: 4.6, img: '/images/SamsungTabS10.jpg' },
    { id: nanoid(6), name: 'Sony WH-1000XM6', category: 'Аксессуары', desc: 'Лучшие полноразмерные наушники с шумоподавлением', price: 28000, stock: 22, rating: 4.9, img: '/images/SonyWH-1000XM6.jpg' },
];

app.use(express.json());

app.use(cors({
    origin: "http://localhost:3001",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use((req, res, next) => {
    res.on('finish', () => {
        console.log(`[${new Date().toISOString()}] [${req.method}] ${res.statusCode} ${req.path}`);
        if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
            console.log('Body:', req.body);
        }
    });
    next();
});

// Swagger

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API интернет-магазина TechShop',
            version: '1.0.0',
            description: 'CRUD API для управления товарами интернет-магазина',
        },
        servers: [
            {
                url: `http://localhost:${port}`,
                description: 'Локальный сервер',
            },
        ],
    },
    apis: ['./app.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Swagger UI доступен по адресу /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Схема Product

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - name
 *         - category
 *         - price
 *       properties:
 *         id:
 *           type: string
 *           description: Автоматически сгенерированный уникальный ID товара
 *         name:
 *           type: string
 *           description: Название товара
 *         category:
 *           type: string
 *           description: Категория товара
 *         desc:
 *           type: string
 *           description: Краткое описание товара
 *         price:
 *           type: number
 *           description: Цена товара в рублях
 *         stock:
 *           type: integer
 *           description: Количество товара на складе
 *         rating:
 *           type: number
 *           description: Рейтинг товара от 0 до 5
 *         img:
 *           type: string
 *           description: Путь к изображению товара
 *       example:
 *         id: "abc123"
 *         name: "iPhone 16 Pro"
 *         category: "Смартфоны"
 *         desc: "Флагман Apple с камерой 48 МП"
 *         price: 88000
 *         stock: 12
 *         rating: 4.9
 *         img: "/images/iPhone16Pro.jpg"
 */

// Вспомогательная функция

function findProductOr404(id, res) {
    const product = products.find(p => p.id === id);
    if (!product) {
        res.status(404).json({ error: "Product not found" });
        return null;
    }
    return product;
}

// Эндпоинты

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Возвращает список всех товаров
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Список товаров
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
app.get("/api/products", (req, res) => {
    res.json(products);
});

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Получает товар по ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара
 *     responses:
 *       200:
 *         description: Данные товара
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Товар не найден
 */
app.get("/api/products/:id", (req, res) => {
    const product = findProductOr404(req.params.id, res);
    if (!product) return;
    res.json(product);
});

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Создаёт новый товар
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - category
 *               - price
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               desc:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *               rating:
 *                 type: number
 *               img:
 *                 type: string
 *     responses:
 *       201:
 *         description: Товар успешно создан
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Ошибка в теле запроса
 */
app.post("/api/products", (req, res) => {
    const { name, category, desc, price, stock, rating, img } = req.body;
    if (!name || !category || !price) {
        return res.status(400).json({ error: "name, category and price are required" });
    }
    const newProduct = {
        id: nanoid(6),
        name: name.trim(),
        category: category.trim(),
        desc: desc?.trim() || "",
        price: Number(price),
        stock: Number(stock) || 0,
        rating: Number(rating) || 0,
        img: img?.trim() || "",
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

/**
 * @swagger
 * /api/products/{id}:
 *   patch:
 *     summary: Обновляет данные товара
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               desc:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *               rating:
 *                 type: number
 *               img:
 *                 type: string
 *     responses:
 *       200:
 *         description: Обновлённый товар
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Товар не найден
 */
app.patch("/api/products/:id", (req, res) => {
    const product = findProductOr404(req.params.id, res);
    if (!product) return;

    const { name, category, desc, price, stock, rating, img } = req.body;
    if (name !== undefined) product.name = name.trim();
    if (category !== undefined) product.category = category.trim();
    if (desc !== undefined) product.desc = desc.trim();
    if (price !== undefined) product.price = Number(price);
    if (stock !== undefined) product.stock = Number(stock);
    if (rating !== undefined) product.rating = Number(rating);
    if (img !== undefined) product.img = img;

    res.json(product);
});

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Удаляет товар
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара
 *     responses:
 *       204:
 *         description: Товар успешно удалён (нет тела ответа)
 *       404:
 *         description: Товар не найден
 */
app.delete("/api/products/:id", (req, res) => {
    const exists = products.some(p => p.id === req.params.id);
    if (!exists) return res.status(404).json({ error: "Product not found" });
    products = products.filter(p => p.id !== req.params.id);
    res.status(204).send();
});

// Обработчики ошибок

app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
});

app.use((err, req, res, next) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "Internal server error" });
});

app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
    console.log(`Swagger UI доступен по адресу http://localhost:${port}/api-docs`);
});
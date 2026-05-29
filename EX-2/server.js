import express from 'express';
import articleRouter from './routes/articleRoute.js';
import categoryRouter from './routes/categoryRoute.js';
import journalistRouter from './routes/journalistRoute.js';

const app = express();
app.use(express.json());

const PORT = 3000;

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to the news API',
        endpoints: ['/articles', '/categories', '/journalists']
    });
});

app.use('/articles', articleRouter);
app.use('/categories', categoryRouter);
app.use('/journalists', journalistRouter);

// app.get('/', (req, res) => {
//     res.json(articles)
// });

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
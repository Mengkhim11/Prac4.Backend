import express from 'express';
import userRouter from './routes/userRoute.js';

const app = express();
app.use(express.json());

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the users API', endpoints: ['/users', '/users/:id'] });
});

app.use('/users', userRouter);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});


import express from 'express'
import cors from 'cors';
import usersRouter from './Router/usersRouter.js';

const app = express();
const port = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());
app.use('/api', usersRouter);

app.get('/api', (req, res) => {
    res.send('Backend is working');
})

app.get('/', (req, res) => {
    res.send('hello world');
})

app.listen(port, () => {
    console.log(`App is running on port http://localhost:${port}`);
})
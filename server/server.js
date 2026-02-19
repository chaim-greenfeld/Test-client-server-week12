import express from 'express'
import cors from 'cors'
import 'dotenv/config';
import readDataRouter from './routes/dataRouter.js'

const PORT = process.env.PORT;


const app = express()

app.use(express.json())
app.use(cors())


app.use('/', readDataRouter)



// ============================================== //
app.use((req, res) => {
    res.status(404).send('Not found');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
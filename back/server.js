import express from 'express'
import db from './db/db.js'
import cors from 'cors'
import userRoutes from './routes/user.route.js'
import cocktailRoutes from './routes/cocktail.route.js';

const app = express()

app.use(express.json())

const port = process.env.PORT

db()

app.use(cors({
    origin: "*",
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: "Origin, X-Requested-With, x-access-token, role, Content, Accept, Content-Type, Authorization"
}));

app.listen(port, () => {
    console.log(`Connecté sur port ${port}`)
})

// routes----------
app.use('/users', userRoutes)
app.use('/cocktails', cocktailRoutes);

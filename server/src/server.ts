import cors from "cors";
import dotenv from "dotenv";
import errorMiddleware from "./middleware/errorMiddleware";
import express from "express"
import movieRoutes from "./routes/movie.routes"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors({
    origin: "http://localhost:8081",
    credentials: true
}));
app.use(express.json());

app.get('/', (req, res) => {
    res.send('get');
});

// Routes
app.use('/movie', movieRoutes);


app.use(errorMiddleware);

app.listen(PORT, () => console.log(`Server has started on port: ${PORT}`));
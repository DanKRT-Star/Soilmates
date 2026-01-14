import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./libs/db.js";
import authRoute from "./routes/authRoute.js";
import userRoute from "./routes/userRoute.js";
import PlantRoute from "./routes/PlantRoute.js";
import followerRoute from "./routes/followRoute.js";
import postRoute from "./routes/postRoute.js";
import shareRoute from "./routes/shareRoute.js";
import weatherRoute from "./routes/weatherRoute.js";
import cityRoute from './routes/cityRoute.js'
import plantLibraryRoute from './routes/plantLibraryRoute.js';
import cookieParser from "cookie-parser";
import { protectedRoute } from "./middlewares/authMiddleware.js";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
}));

//public routes

app.use('/api/auth', authRoute)


//private routes
app.use(protectedRoute);
app.use('/api/users', userRoute);
app.use('/api/plants', PlantRoute);
app.use('/api/followers', followerRoute);
app.use("/api/posts", postRoute);
app.use("/api/share", shareRoute);
app.use('/api/weather', weatherRoute);
app.use('/api/cities', cityRoute);
app.use('/api/plant-library', plantLibraryRoute);

connectDB().then(() => {
    app.listen(PORT, () => {
    console.log(`Server bắt đầu trên cổng: ${PORT}`);
    });
});
import express from "express";
import cors from "cors";
import errorHandler from "./middleware/errorHandler.js";
import notFoundHandler from "./middleware/notFoundHandler.js";
import publisherRouter from "./routers/publisher.router.js";
import magazineRouter from "./routers/magazine.router.js";
import tagRouter from "./routers/tag.router.js";
import articleRouter from "./routers/article.router.js";


const startServer= () => {
    const app= express();

    app.use(cors());
    app.use(express.json());

    app.use("/publishers", publisherRouter);
    app.use("/magazines", magazineRouter);
    app.use("/tags", tagRouter);
    app.use("/articles", articleRouter);

    app.use(errorHandler);
    app.use(notFoundHandler);

    const port = Number (process.env.PORT) || 3000
    app.listen(port, ()=> console.log(`Server running on ${port} port`));
}

export default startServer;
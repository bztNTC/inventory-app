import { buildApp } from "./app.js";

const port = Number(process.env.PORT ?? 3333);
const host = "0.0.0.0";

const app = buildApp();

app
    .listen({ port, host })
    .then(() => {
        app.log.info(`API rodando em http://localhost:${port}`);
        app.log.info(`Docs: http://localhost:${port}/docs`);
    })
    .catch((err) => {
        app.log.error(err);
        process.exit(1);
    });

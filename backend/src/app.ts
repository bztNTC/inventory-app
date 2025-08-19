import Fastify from "fastify";
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import {
    ZodTypeProvider,
    validatorCompiler,
    serializerCompiler,   // <—
} from "fastify-type-provider-zod";
import { z } from "zod";

export function buildApp() {
    const app = Fastify({ logger: true }).withTypeProvider<ZodTypeProvider>();

    // **Essencial** para usar Zod no schema do Fastify
    app.setValidatorCompiler(validatorCompiler);
    app.setSerializerCompiler(serializerCompiler);

    app.register(swagger, {
        openapi: {
            info: {
                title: "Inventory API",
                description: "Docs do sistema de Inventário/Estoque",
                version: "0.1.0",
            },
            servers: [{ url: "http://localhost:3333" }],
        },
    });

    app.register(swaggerUI, { routePrefix: "/docs" });

    app.route({
        method: "GET",
        url: "/health",
        schema: {
            response: {
                200: z.object({ status: z.literal("ok") }),
            },
        },
        handler: async (): Promise<{ status: "ok" }> => ({ status: "ok" })
    });

    return app;
}






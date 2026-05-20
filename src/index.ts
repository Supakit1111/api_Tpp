import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const app = new Elysia()
  .use(cors())
  .get("/", () => "Hello Elysia")
  .group("/api", (app) =>
    app
      .get("/tickets", async () => {
        try {
          const tickets = await prisma.repairTicket.findMany({
            orderBy: { reported_at: "desc" },
          });
          return tickets;
        } catch (error: any) {
          return new Response(JSON.stringify({ error: error.message }), { status: 500 });
        }
      })
      .post("/tickets", async ({ body }: any) => {
        try {
          const ticket = await prisma.repairTicket.create({
            data: {
              reporter: body.reporter,
              description: body.description,
              reported_at: body.reported_at ? new Date(body.reported_at) : new Date(),
            },
          });
          return ticket;
        } catch (error: any) {
          return new Response(JSON.stringify({ error: error.message }), { status: 500 });
        }
      })
      .put("/tickets/:id", async ({ params: { id }, body }: any) => {
        try {
          const ticket = await prisma.repairTicket.update({
            where: { id: Number(id) },
            data: {
              reporter: body.reporter,
              description: body.description,
              reported_at: body.reported_at ? new Date(body.reported_at) : undefined,
            },
          });
          return ticket;
        } catch (error: any) {
          return new Response(JSON.stringify({ error: error.message }), { status: 500 });
        }
      })
      .delete("/tickets/:id", async ({ params: { id } }: any) => {
        try {
          const ticket = await prisma.repairTicket.delete({
            where: { id: Number(id) },
          });
          return ticket;
        } catch (error: any) {
          return new Response(JSON.stringify({ error: error.message }), { status: 500 });
        }
      })
  )
  .listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);

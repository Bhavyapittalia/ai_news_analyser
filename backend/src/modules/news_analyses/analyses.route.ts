import type { FastifyInstance, HookHandlerDoneFunction } from "fastify"
import { analysesNews } from "../news_analyses/analyses.controller.ts"

export const newsAnalysesRoute = (server: FastifyInstance,opts: any, done: HookHandlerDoneFunction) => {
    server.post('/analyses', (req, reply) => {
        return analysesNews(req, reply)
    })
    done()
}
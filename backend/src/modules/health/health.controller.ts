import type { FastifyReply, FastifyRequest } from "fastify"
import { db } from "../../prisma/db.ts"
import { AppError } from "../../lib/errors.ts"

export const getHealth = async (req: FastifyRequest, reply: FastifyReply) => {
    await db.orm.public.source.limit(1).all()

    return reply.send({
        status: 'ok',
        database: 'up'
    })
}
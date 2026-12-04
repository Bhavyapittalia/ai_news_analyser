import fp from 'fastify-plugin'
import { AppError } from '../lib/errors.ts'
import { ZodError } from 'zod'
import { DatabaseError } from 'pg'

export default fp(async (server) => {

    // this is not middleware but it is using the fastify inbuilt 'setErrorHandler' for handling all the errors
    server.setErrorHandler((error, req, reply) => {

        if (error instanceof Error && "code" in error) {
            console.error("ERROR NAME:", error.name)
            console.error("ERROR MESSAGE:", error.message)
            console.error("ERROR CODE:", error.code)
            console.error("ERROR CAUSE:", error.cause)

        }

        if (error instanceof AppError) {
            return reply.status(error.statusCode).send({
                // we will able to use the error.statusCode here only as we are expec   ting that the error will be instance of AppError
                success: false,
                error: error.message
            })
        }

        if (error instanceof ZodError) {
            return reply.status(400).send({
                success: false,
                error: "Validation failed",
                // zod is providing one powerful feature which will tell frontend that in which particular field validation failed
                issues: error.issues
            })
        }

        if (error instanceof Error && "code" in error && error.code === "DRIVER.NOT_CONNECTED") {
            return reply.status(503).send({
                success: false,
                database: "down",
                error: "Database connection failed"
            })
        }

        return reply.status(500).send({
            success: false,
            error: "Internal server error"
        })
    })
})

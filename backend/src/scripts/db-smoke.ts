import { db } from "../prisma/db.ts";

const sources = await db.orm.public.source.all()
console.log(sources)

await db.close()
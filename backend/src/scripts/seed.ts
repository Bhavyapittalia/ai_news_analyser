// why this seed file is needed
  // in 3.5 plan task there is "injest job" which will do this in every 5 minutes
      //  1. Look at the Source table: "which news websites should I visit?"
      // 2. Visit each one and download its articles
      // 3. Save the articles


import { db } from '../prisma/db.ts' 

const sources = [
    {
        name: 'BBC News: World',
        type: 'rss',
        url: 'https://feeds.bbci.co.uk/news/world/rss.xml'
    },

    {
        name: 'AL Jazeera English',
        type: 'rss',
        url: 'https://www.aljazeera.com/xml/rss/all.xml'
    },
]

for (const s of sources) {
    await db.orm.public.source.upsert({
        create: s,
        update: {url: s.url},
        conflictOn: {name: s.name}
    })
    console.log(`seeded: ${s.name}`)
}

await db.close()

import type { PageServerLoad } from "./$types";
import { db } from '$lib/server/db'
import * as table from '$lib/server/db/schema'
import { eq } from "drizzle-orm";

export const load: PageServerLoad = async ({ params }) => {
  const rows = await db.select().from(table.note).where(eq(table.note.id, params.id)).limit(1)

  return {
    note: rows[0] ?? null
  }
}

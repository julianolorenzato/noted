import type { Actions, PageServerLoad } from "./$types";
import { db } from '$lib/server/db'
import * as table from '$lib/server/db/schema'
import { fail, redirect } from "@sveltejs/kit";
import { desc, eq, sql } from "drizzle-orm";

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n))

const DEFAULT_PAGE = 1
const DEFAULT_PER = 10

export const load: PageServerLoad = async ({ url, locals }) => {
  const page = clamp(Number(url.searchParams.get('page') ?? DEFAULT_PAGE), 1, 10_000)
  const per = clamp(Number(url.searchParams.get('per') ?? DEFAULT_PER), 1, 100)
  const offset = (page - 1) * per

  if (!locals.user) {
    return redirect(302, "/")
  }

  const [rows, [{ count }]] = await Promise.all([
    db.select().from(table.note).where(eq(table.note.userId, locals.user.id)).orderBy(desc(table.note.createdAt)).limit(per).offset(offset),
    db.select({ count: sql<number>`count(*)` }).from(table.note).where(eq(table.note.userId, locals.user.id))
  ])

  const pages = Math.max(1, Math.ceil(count / per))

  return {
    notes: rows,
    page,
    per,
    total: count,
    pages
  }
}


export const actions: Actions = {
  create: async ({ request, locals }) => {
    if (!locals.user) {
      return fail(400, { message: "Need user" })
    }

    const formData = await request.formData()

    const title = formData.get('title')
    const body = formData.get('body')

    if (!title) {
      return fail(400, { message: "Title must not be empty" })
    }

    if (!body) {
      return fail(400, { message: "Body must not be empty" })
    }

    const note: table.Note = {
      id: crypto.randomUUID(),
      body: title as string,
      title: body as string,
      userId: locals.user?.id,
      createdAt: new Date(),
    }

    await db.insert(table.note).values(note)


  }
}

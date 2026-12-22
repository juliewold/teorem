/** The database returns at most this many rows per request (max_rows). Rows after that are left out without an error. */
export const PAGE_SIZE = 1000;

/**
 * Reads every row of a list, one page at a time. Use it for lists that grow. The query must have an order that puts each
 * row in one fixed place, for example by ending with the id. Otherwise a row can be skipped between two pages.
 */
export async function allRows<Row>(
  readPage: (from: number, to: number) => PromiseLike<{ data: Row[] | null; error: unknown }>,
): Promise<Row[]> {
  const rows: Row[] = [];
  for (;;) {
    const { data, error } = await readPage(rows.length, rows.length + PAGE_SIZE - 1);
    if (error) throw error;
    rows.push(...(data ?? []));
    if (!data || data.length < PAGE_SIZE) return rows;
  }
}

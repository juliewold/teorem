// In-memory stand-in for src/lib/supabase.ts. It supports the query calls the progress services use, and lets a test
// delay or fail each request. No network.
export const db = {
  tables: {},
  log: [],
  /** Runs before each request. Await to delay it, return an error to fail it. */
  intercept: async () => undefined,
  user: null,
  /** Stored files by "bucket/path". */
  files: new Set(),
  reset(tables = {}) {
    this.tables = structuredClone(tables);
    this.log = [];
    this.intercept = async () => undefined;
    this.user = null;
    this.files = new Set();
  },
};

// Reads a column, also as `column->>0` like PostgREST.
const read = (row, column) => {
  const [name, index] = column.split("->>");
  if (index === undefined) return row[name];
  const value = row[name]?.[Number(index)];
  return value === undefined || value === null ? null : String(value);
};

const matches = (row, filters) => filters.every(([kind, column, value, inner]) => {
  const actual = read(row, column);
  if (kind === "eq") return String(actual) === String(value) && actual !== null;
  if (kind === "is") return (actual ?? null) === value;
  if (kind === "in") return value.includes(actual);
  if (kind === "like") return String(actual).startsWith(value.replace(/%$/, ""));
  if (kind === "not" && inner === "is") return (actual ?? null) !== value;
  if (kind === "not" && inner === "in") return !value.includes(String(actual));
  throw new Error(`Unknown filter ${kind}`);
});

const uniqueKeys = {
  progress: ["user_id", "item_id", "item_type"],
  book_progress: ["user_id", "book_id"],
  book_task_progress: ["user_id", "task_id"],
  exam_task_progress: ["user_id", "exam_id", "task_label"],
  practice_sessions: ["user_id", "id"],
  practice_active_sessions: ["user_id", "subject_id"],
  favorites: [],
};

function builder(table) {
  const query = { table, op: "select", filters: [], payload: undefined, single: false, returning: false, from: 0, to: Infinity };
  const run = async () => {
    db.log.push(query);
    const error = await db.intercept(query);
    if (error) return { data: null, error };
    const rows = (db.tables[table] ??= []);
    const keys = uniqueKeys[table] ?? [];
    const same = (a, b) => keys.length > 0 && keys.every(key => a[key] === b[key]);
    let affected = [];
    // Like the real API, a request never returns more than 1000 rows, and says nothing about the rest.
    if (query.op === "select") affected = rows.filter(row => matches(row, query.filters))
      .slice(query.from, Math.min(query.to + 1, query.from + 1000));
    if (query.op === "update") {
      affected = rows.filter(row => matches(row, query.filters));
      affected.forEach(row => Object.assign(row, structuredClone(query.payload)));
    }
    if (query.op === "delete") {
      affected = rows.filter(row => matches(row, query.filters));
      db.tables[table] = rows.filter(row => !affected.includes(row));
    }
    if (query.op === "insert" || query.op === "upsert") {
      for (const item of [query.payload].flat()) {
        const existing = rows.find(row => same(row, item));
        if (existing && query.op === "insert") return { data: null, error: { code: "23505", message: "duplicate key" } };
        if (existing) Object.assign(existing, structuredClone(item));
        else rows.push(structuredClone(item));
        affected.push(item);
      }
    }
    const data = structuredClone(affected);
    if (query.single) return { data: data[0] ?? null, error: null };
    return { data: query.op === "select" || query.returning ? data : null, error: null };
  };
  const api = {
    select() { query.returning = true; return api; },
    insert(payload) { query.op = "insert"; query.payload = payload; return api; },
    upsert(payload) { query.op = "upsert"; query.payload = payload; return api; },
    update(payload) { query.op = "update"; query.payload = payload; return api; },
    delete() { query.op = "delete"; return api; },
    match(values) { for (const [column, value] of Object.entries(values)) query.filters.push(["eq", column, value]); return api; },
    not(column, kind, value) { query.filters.push(["not", column, value, kind]); return api; },
    order: () => api,
    range(from, to) { query.from = from; query.to = to; return api; },
    maybeSingle() { query.single = true; return api; },
    single() { query.single = true; return api; },
    then: (resolve, reject) => run().then(resolve, reject),
  };
  for (const kind of ["eq", "is", "in", "like"]) api[kind] = (column, value) => { query.filters.push([kind, column, value]); return api; };
  return api;
}

const storageRequest = async (op, bucket, paths) => {
  const error = await db.intercept({ op, table: `storage:${bucket}`, paths });
  if (error) return { data: null, error };
  for (const path of paths) db.files[op === "upload" ? "add" : "delete"](`${bucket}/${path}`);
  return { data: {}, error: null };
};

export const supabase = {
  from: builder,
  storage: {
    from: bucket => ({
      upload: path => storageRequest("upload", bucket, [path]),
      remove: paths => storageRequest("remove", bucket, paths),
    }),
  },
  auth: { getUser: async () => ({ data: { user: db.user }, error: null }) },
};

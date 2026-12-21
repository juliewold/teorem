// Testdouble for src/lib/supabase.ts, brukt av tests/exam-hub-subject-switch.test.mjs.
// Ingen nettverkskall. Svar og forsinkelse per fag styres av globalThis.__examHub.

const hub = () => globalThis.__examHub;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function gate(subjectId) {
  const state = hub();
  await wait(state.delays[subjectId] ?? 0);
  if (state.failSubjects.includes(subjectId)) {
    return { data: null, error: { message: "Testfeil" } };
  }
  return null;
}

async function respond(table, filters) {
  if (table === "exams") {
    const failure = await gate(filters.subject_id);
    if (failure) return failure;
    return { data: hub().exams[filters.subject_id] ?? [], error: null };
  }
  return { data: [], error: null };
}

function builder(table) {
  const filters = {};
  const api = new Proxy({}, {
    get(_, name) {
      if (name === "then") {
        return (resolve, reject) => respond(table, filters).then(resolve, reject);
      }
      return (...args) => {
        if (name === "eq") filters[args[0]] = args[1];
        return api;
      };
    },
  });
  return api;
}

export const supabase = {
  auth: {
    getUser: async () => ({ data: { user: null }, error: null }),
  },
  from(table) {
    return builder(table);
  },
  rpc(name, args = {}) {
    const run = async () => {
      if (name === "list_exam_attempts") {
        const failure = await gate(args.p_subject_id);
        if (failure) return failure;
      }
      return { data: [], error: null };
    };
    return { then: (resolve, reject) => run().then(resolve, reject) };
  },
  storage: {
    from() {
      return { remove: async () => ({ data: null, error: null }) };
    },
  },
};

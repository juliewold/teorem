type Storage = Pick<globalThis.Storage, "getItem" | "setItem">;

export type ExamPracticeSession = {
  title: string;
  lectureId?: string;
  ids: string[];
  current: string;
};

export type ExamOverviewState = { open: string[]; top: number };

export function examBankStorage(storage: Storage, userId: string) {
  const memory = new Map<string, unknown>();
  const key = (name: string) => `teorem:exam-bank:${userId}:${name}`;
  const read = <T>(name: string): T | undefined => {
    try {
      if (memory.has(name)) return (memory.get(name) as T | null) ?? undefined;
      return JSON.parse(storage.getItem(key(name)) ?? "null") ?? undefined;
    } catch {
      return memory.get(name) as T | undefined;
    }
  };
  const write = (name: string, value: unknown) => {
    memory.set(name, value);
    try {
      storage.setItem(key(name), JSON.stringify(value));
    } catch {
      // Keep the session usable in this page visit if browser storage is unavailable.
    }
  };
  return {
    session: (id: string) => read<ExamPracticeSession>(`session:${id}`),
    saveSession: (id: string, session: ExamPracticeSession) => write(`session:${id}`, session),
    latest: () => read<string>("latest"),
    setLatest: (id: string | null) => write("latest", id),
    examPosition: (id: string) => read<string>(`exam:${id}`),
    saveExamPosition: (id: string, card: string | null) => write(`exam:${id}`, card),
    overview: (mode: string) => read<ExamOverviewState>(mode) ?? { open: [], top: 0 },
    saveOverview: (mode: string, state: ExamOverviewState) => write(mode, state),
  };
}

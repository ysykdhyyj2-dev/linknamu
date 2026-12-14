import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

// 서버 한 대에서 파일에 저장하는 방식입니다.
// Vercel 같은 서버리스 환경에 배포하려면 DB로 바꿔야 합니다.
const FILE = path.join(process.cwd(), "data", "clicks.json");

export type Clicks = Record<string, number>;

export async function readClicks(): Promise<Clicks> {
  try {
    return JSON.parse(await readFile(FILE, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
    throw error;
  }
}

// 동시에 들어온 클릭이 서로를 덮어쓰지 않도록 차례대로 처리합니다.
let queue: Promise<unknown> = Promise.resolve();

export function addClick(id: string): Promise<number> {
  const result = queue.then(async () => {
    const clicks = await readClicks();
    clicks[id] = (clicks[id] ?? 0) + 1;
    await mkdir(path.dirname(FILE), { recursive: true });
    await writeFile(`${FILE}.tmp`, JSON.stringify(clicks, null, 2));
    await rename(`${FILE}.tmp`, FILE);
    return clicks[id];
  });
  queue = result.catch(() => {});
  return result;
}

/**
 * Run non-critical setup work one small task at a time after the page is up,
 * instead of all at once while it starts (that blocks the main thread).
 */
type Job = () => void;
const queue: Job[] = [];
let running = false;

const tick = () => {
  const job = queue.shift();
  if (!job) {
    running = false;
    return;
  }
  try {
    job();
  } finally {
    setTimeout(tick, 0); // yield to the browser between jobs
  }
};

export function idle(job: Job): () => void {
  let cancelled = false;
  queue.push(() => {
    if (!cancelled) job();
  });
  if (!running) {
    running = true;
    setTimeout(tick, 0);
  }
  return () => {
    cancelled = true;
  };
}

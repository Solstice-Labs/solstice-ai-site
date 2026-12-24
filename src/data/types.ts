export type Tier = {
  tag: string;
  name: string;
  arch: string;
  work: string;
};

export type CatalogModel = {
  id: string;
  n: string;
  d: string;
  f: string;
  p: number;
  t: string[];
  fm: string[];
  dl: number;
  dt: string;
  lk: number;
  dt2: string;
  v: number;
  dr: number;
  b: string;
  h: string;
};

export type BenchRow = [string, string, number, number];
export type FamilyRow = [string, number, string, string];
export type Checkpoint = [string, number, string];

export type LogEntry = {
  d: string;
  k: string;
  t: string;
  b: string;
  l: string[];
  h: string;
};

export type TraceRow = {
  id: string;
  task: string;
  turns: number;
  tools: string[];
  model: string;
  src: string;
  reason: string;
  out: string;
};

export type LeaderboardModel = {
  id: string;
  name: string;
  fmt: string;
  alltime: number;
  month: number;
  likes: number;
  mod: string;
  url: string;
};

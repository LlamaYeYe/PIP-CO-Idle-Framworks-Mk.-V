/** One pipe of the Pipes screensaver. */
interface PipesPipe {
  /** Grid point where its current straight run started. */
  i: number;
  j: number;
  k: number;
  /** Direction of the run (0-5: +x -x +y -y +z -z), -1 = none. */
  d: number;
  /** Length of the run in grid steps. */
  L: number;
  /** How far along the run it has grown, in grid steps. */
  u: number;
  /** Runs left before the pipe ends. */
  n: number;
  /** How far the run starts and ends short of its grid points (room for a ball joint). */
  a: number;
  b: number;
  /** Joint at the start and at the end of the run (1 = ball, 2 = elbow). */
  ka: number;
  kb: number;
  /** Paint (0-3). */
  c: number;
  /** Number of this run and of the run before. */
  r: number;
  pr: number;
  /** Grid step of the run it is growing in, and its kept piece (-1 = none). */
  cu: number;
  s: number;
  /** Which way the run points on the screen (a unit vector; 9 = straight at us). */
  ax: number;
  ay: number;
}

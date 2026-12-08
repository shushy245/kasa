// the one place the package reads the wall clock; everything else takes it as a dependency.
export const systemNow = (): number => Date.now();

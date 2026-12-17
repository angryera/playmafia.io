/** Turns the change-log's compact "0.902" into "0.9.2". */
export const formatVersion = (version: string): string => {
  const semverMatch = version.match(/^(\d+)\.(\d{3})$/);
  if (!semverMatch) return version;
  const [, major, compactVersion] = semverMatch;
  const minor = compactVersion[0];
  const patch = Number(compactVersion.slice(1));
  return `${major}.${minor}.${patch}`;
};

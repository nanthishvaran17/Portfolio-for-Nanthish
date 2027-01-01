export const legacyTitles: Record<string, string> = {
  "NEC Results 2.0": "Exam Result Analysis",
  ShardDrive: "DrivePool",
};
export function aliases(title: string) {
  return (
    legacyTitles[title] ||
    (title === "Career & Education Advisor"
      ? "KalviNext"
      : title === "Nandha LeetCode Tracker"
        ? "Coding Intelligence Platform"
        : title === "Pilot AI"
          ? "SpecCraft Studio"
          : "")
  );
}
export const collectionHash = (title: string) =>
  "#work-" +
  encodeURIComponent(
    (legacyTitles[title] || title).toLowerCase().replaceAll(" ", "-"),
  );

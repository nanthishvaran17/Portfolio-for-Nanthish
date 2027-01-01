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
export function evidence(title: string, ta: boolean) {
  if (title === "Satellite Intelligence" || title === "EcoSphere")
    return ta ? "திட்டக் கருத்து" : "Concept";
  if (title === "Solar Management")
    return ta ? "முகப்பு முன்மாதிரி" : "UI prototype";
  if (title === "Smart E-Waste Exchange")
    return ta ? "குழு யோசனை" : "Team concept";
  if (["PUMS", "Robits Automatic Car"].includes(title))
    return ta ? "பட்டறை முன்மாதிரி" : "Workshop prototype";
  if (title === "VisionNext AI")
    return ta ? "போட்டி முன்மாதிரி" : "Hackathon prototype";
  if (title === "Career & Education Advisor")
    return ta ? "முதல் பரிசு" : "Award winner";
  if (title === "Nandha LeetCode Tracker")
    return ta ? "தொடர்ந்து மேம்படுகிறது" : "Ongoing";
  return ta ? "குறியீடு உள்ளது" : "Source available";
}
export const collectionHash = (title: string) =>
  "#work-" +
  encodeURIComponent(
    (legacyTitles[title] || title).toLowerCase().replaceAll(" ", "-"),
  );

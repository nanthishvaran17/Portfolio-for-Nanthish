export const collectionHash = (title: string) =>
  "#work-" + encodeURIComponent(title.toLowerCase().replaceAll(" ", "-"));

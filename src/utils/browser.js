export function readLanguage() {
  try {
    return localStorage.getItem("portfolio-language") === "de" ? "de" : "en";
  } catch {
    return "en";
  }
}

export function saveLanguage(language) {
  try {
    localStorage.setItem("portfolio-language", language);
  } catch {
    /* Storage is optional. */
  }
}

export function assetUrl(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

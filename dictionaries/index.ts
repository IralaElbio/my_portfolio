const dictionaries = {
  en: () => import("./en.json").then((module) => module.default),
  es: () => import("./es.json").then((module) => module.default),
};

export const getDictionary = async (locale: string) => {
  return locale === "en" ? dictionaries.en() : dictionaries.es();
};

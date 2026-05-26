const RTL_LANGUAGES = ["ar", "ur"];

export const getDirection = (language: string) => {
  return RTL_LANGUAGES.includes(language) ? "rtl" : "ltr";
};

import { LANGUAGES } from "../../i18n/config/language";

import { useTranslation } from "react-i18next";

function LanguageSwitcher() {
  const { i18n, t } = useTranslation("common");

  const currentLanguage = i18n.language;

  const handleLanguageChange = (language: string) => {
    i18n.changeLanguage(language);
  };

  return (
    <div className="flex items-center gap-3">
      <span className="font-medium">{t("changeLanguage")}:</span>

      {Object.values(LANGUAGES).map((language) => (
        <button
          key={language.code}
          onClick={() => handleLanguageChange(language.code)}
          className={`
              px-4 py-2 rounded-lg border
              transition-all duration-200
              
              ${
                currentLanguage === language.code
                  ? "bg-black text-white"
                  : "bg-white text-black"
              }
            `}
        >
          {language.label}
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitcher;

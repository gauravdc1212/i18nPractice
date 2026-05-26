import { useTranslation } from "react-i18next";

function HomePage() {
  const { t } = useTranslation("common");

  return (
    <div className="bg-white rounded-2xl p-10 shadow-xl">
      <h1 className="text-4xl font-bold mb-4">{t("appName")}</h1>

      <p className="text-lg">{t("welcome")}</p>

      <p className="mt-4">
        {t("welcomeUser", {
          name: "Gaurav",
        })}
      </p>

      <div className="mt-6 space-y-2">
        <p>
          {t("notification", {
            count: 1,
          })}
        </p>

        <p>
          {t("notification", {
            count: 5,
          })}
        </p>
      </div>
    </div>
  );
}

export default HomePage;

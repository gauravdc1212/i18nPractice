import { useTranslation } from "react-i18next";

function ProfilePage() {
  const { t } = useTranslation("profile");

  const profile = {
    name: "Gaurav Kumar Singh",

    email: "gaurav@gmail.com",

    role: "Frontend Developer",

    location: "India",
  };

  return (
    <div className="bg-white rounded-2xl p-10 shadow-xl">
      <h1 className="text-3xl font-bold mb-2">{t("title")}</h1>

      <p className="text-gray-600 mb-8">{t("description")}</p>

      <div className="space-y-5">
        <div>
          <h2 className="text-gray-500">{t("name")}</h2>

          <p className="text-xl font-semibold">{profile.name}</p>
        </div>

        <div>
          <h2 className="text-gray-500">{t("email")}</h2>

          <p className="text-xl font-semibold">{profile.email}</p>
        </div>

        <div>
          <h2 className="text-gray-500">{t("role")}</h2>

          <p className="text-xl font-semibold">{profile.role}</p>
        </div>

        <div>
          <h2 className="text-gray-500">{t("location")}</h2>

          <p className="text-xl font-semibold">{profile.location}</p>
        </div>

        <button className="mt-6 px-6 py-3 bg-black text-white rounded-xl">
          {t("editProfile")}
        </button>
      </div>
    </div>
  );
}

export default ProfilePage;

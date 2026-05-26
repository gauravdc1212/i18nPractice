import { useTranslation } from "react-i18next";

function DashboardPage() {
  const { t } = useTranslation("dashboard");

  const stats = [
    {
      title: t("totalUsers"),
      value: "12,540",
    },

    {
      title: t("totalRevenue"),
      value: "$48,200",
    },

    {
      title: t("totalOrders"),
      value: "1,245",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl p-10 shadow-xl">
        <h1 className="text-3xl font-bold mb-4">{t("title")}</h1>

        <p className="text-gray-600">{t("description")}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((item) => (
          <div key={item.title} className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-lg text-gray-500">{item.title}</h2>

            <p className="text-3xl font-bold mt-2">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Analytics */}
      <div className="bg-white rounded-2xl p-10 shadow-xl">
        <h2 className="text-2xl font-bold mb-4">{t("analytics")}</h2>

        <p className="text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
          voluptatibus.
        </p>
      </div>
    </div>
  );
}

export default DashboardPage;

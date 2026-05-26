import "i18next";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "common";

    resources: {
      common: {
        appName: string;

        welcome: string;

        changeLanguage: string;

        welcomeUser: string;

        notification: string;
      };

      dashboard: {
        title: string;

        description: string;

        totalUsers: string;

        totalRevenue: string;

        totalOrders: string;

        analytics: string;
      };

      profile: {
        title: string;

        description: string;

        name: string;

        email: string;

        role: string;

        location: string;

        editProfile: string;
      };
    };
  }
}

import { useTranslation } from "react-i18next";

import type { Namespace } from "../config/namespaces";

export const useAppTranslation = (namespace?: Namespace) => {
  return useTranslation(namespace);
};

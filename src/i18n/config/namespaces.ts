export const NAMESPACES = {
  common: "common",
  dashboard: "dashboard",
  profile: "profile",
} as const;

export type Namespace =
  (typeof NAMESPACES)[keyof typeof NAMESPACES];

export const DEFAULT_NAMESPACE =
  NAMESPACES.common;
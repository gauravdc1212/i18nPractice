import { Suspense } from "react";

type Props = {
  children: React.ReactNode;
};

function I18nProvider({ children }: Props) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-xl font-semibold">Loading translations...</div>
        </div>
      }
    >
      {children}
    </Suspense>
  );
}

export default I18nProvider;

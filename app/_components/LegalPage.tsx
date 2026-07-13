import SiteFooter from "./SiteFooter";
import { LAST_UPDATED } from "./site";

export default function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-[720px] flex-1 px-5 py-10 sm:px-6 sm:py-14">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      <p className="mt-2 text-sm text-muted">最後更新日期:{LAST_UPDATED}</p>
      <div className="prose mt-8">{children}</div>
      <SiteFooter />
    </main>
  );
}

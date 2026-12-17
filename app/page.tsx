import type { Metadata } from "next";
import Link from "next/link";
import {
  APP_NAME_EN,
  APP_NAME_ZH,
  CONTACT_EMAIL,
  LAST_UPDATED,
  LEARNING_MAP_LABEL,
  LEARNING_MAP_URL,
  THREADS_HANDLE,
  THREADS_URL,
} from "./_components/site";

export const metadata: Metadata = {
  title: { absolute: `${APP_NAME_ZH} ${APP_NAME_EN}｜每天 5 分鐘背多益單字` },
  description: `${APP_NAME_ZH}(${APP_NAME_EN})是幫台灣多益考生每天 5 分鐘背英文單字的 App,免註冊、免帳號。這裡提供隱私政策、使用條款與聯絡方式。`,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[720px] flex-1 flex-col px-5 py-14 sm:px-6 sm:py-20">
      <div className="text-5xl" aria-hidden>
        🍕
      </div>
      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
        {APP_NAME_ZH}
        <span className="ml-2 text-xl font-normal text-muted">
          {APP_NAME_EN}
        </span>
      </h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        幫台灣多益考生每天 5 分鐘背英文單字的學習 App。免註冊、免帳號,
        學習進度都存在你的裝置本機,輕鬆累積實力。
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/privacy"
          className="flex h-12 items-center justify-center rounded-xl bg-foreground px-6 font-medium text-background transition-opacity hover:opacity-90"
        >
          隱私政策
        </Link>
        <Link
          href="/terms"
          className="flex h-12 items-center justify-center rounded-xl border border-border px-6 font-medium transition-colors hover:bg-card"
        >
          使用條款
        </Link>
        <a
          href={LEARNING_MAP_URL}
          target="_blank"
          rel="noopener"
          className="flex h-12 items-center justify-center rounded-xl border border-border px-6 font-medium transition-colors hover:bg-card"
        >
          {LEARNING_MAP_LABEL}
        </a>
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-card p-5 text-sm leading-7 text-muted">
        <p className="font-medium text-foreground">關於這個 App</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>每天 5 分鐘,用零碎時間背多益單字</li>
          <li>完全免註冊、免帳號,不蒐集姓名 / email / 電話</li>
          <li>學習進度存在裝置本機,不上傳到我們的伺服器</li>
        </ul>
      </div>

      <footer className="mt-auto border-t border-border pt-6 text-sm text-muted">
        <p>
          聯絡我們:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-link underline">
            {CONTACT_EMAIL}
          </a>
        </p>
        <p className="mt-1">
          Threads:{" "}
          <a
            href={THREADS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link underline"
          >
            {THREADS_HANDLE}
          </a>
        </p>
        <p className="mt-2">最後更新:{LAST_UPDATED}</p>
      </footer>
    </main>
  );
}

import Link from "next/link";
import {
  CONTACT_EMAIL,
  LEARNING_MAP_LABEL,
  LEARNING_MAP_URL,
  THREADS_HANDLE,
  THREADS_URL,
} from "./site";

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border pt-6 text-sm text-muted">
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
      <p className="mt-1">
        <a
          href={LEARNING_MAP_URL}
          target="_blank"
          rel="noopener"
          className="text-link underline"
        >
          {LEARNING_MAP_LABEL}
        </a>
      </p>
      <p className="mt-3">
        <Link href="/" className="text-link underline">
          ← 返回首頁
        </Link>
      </p>
    </footer>
  );
}

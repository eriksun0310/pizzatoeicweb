import type { Metadata } from "next";
import LegalPage from "../_components/LegalPage";
import {
  APP_NAME_EN,
  APP_NAME_ZH,
  CONTACT_EMAIL,
  THREADS_HANDLE,
  THREADS_URL,
} from "../_components/site";

export const metadata: Metadata = {
  title: "使用條款",
  description: `${APP_NAME_ZH}(${APP_NAME_EN})使用條款:服務說明、授權範圍、App 內購買與退款、免責聲明與準據法。`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="使用條款">
      <p>
        歡迎使用「{APP_NAME_ZH}」({APP_NAME_EN},以下簡稱「本 App」)。
        當你下載、安裝或使用本 App 時,即表示你已閱讀、理解並同意遵守本使用條款。
        若你不同意本條款,請勿使用本 App。
      </p>

      <h2 id="service">一、服務說明</h2>
      <p>
        本 App
        是一款協助使用者學習多益(TOEIC)英文單字的行動應用程式,
        提供單字背誦、答題練習、發音播放與學習進度紀錄等功能。
        我們可能不定期新增、調整或移除部分功能。
      </p>

      <h2 id="license">二、授權範圍</h2>
      <p>
        在你遵守本條款的前提下,我們授予你一項有限、非專屬、不可轉讓、
        可撤回的授權,供你在自有裝置上將本 App 用於
        <strong>個人、非商業</strong>之學習用途。你不得:
      </p>
      <ul>
        <li>將本 App 或其內容用於任何商業銷售、轉售或散布。</li>
        <li>對本 App 進行反向工程、反編譯、破解或試圖取得原始碼。</li>
        <li>移除、變更本 App 中的著作權、商標或其他權利標示。</li>
        <li>以任何自動化程式、爬蟲或其他方式大量擷取內容。</li>
      </ul>

      <h2 id="purchase">三、App 內購買與退款</h2>
      <p>
        本 App 提供免費版與付費的「無上限版」。購買付費功能時,
        款項由 Apple App Store 或 Google Play 商店處理,並依你所使用商店的
        帳號與付款方式扣款。
      </p>
      <p>
        <strong>退款事宜一律依 Apple 或 Google 商店的退款政策辦理</strong>,
        並非由本 App 直接受理。如需申請退款,請透過你購買時所使用的商店提出。
        部分付費為訂閱制者,續訂與取消亦依商店規則辦理。
      </p>

      <h2 id="disclaimer">四、免責聲明</h2>
      <p>
        本 App 所提供的學習內容<strong>僅供輔助學習之用</strong>,
        我們會盡力確保內容正確,但不保證其完全無誤、即時或適用於你的個別需求。
        <strong>本 App 不保證你使用後必能提升多益成績或達到特定分數。</strong>
        本 App 依「現況」與「現有」基礎提供,在法律允許的最大範圍內,
        我們不就其適售性、特定用途適用性或不侵權作任何明示或默示擔保。
      </p>

      <h2 id="ip">五、智慧財產權</h2>
      <p>
        本 App 及其內含之文字、單字資料、例句、音檔、介面設計、商標與軟體,
        均為我們或授權人所有,受著作權法及相關法令保護。
        除本條款明確授予之權利外,你不會取得任何其他權利。
      </p>

      <h2 id="termination">六、服務變更與終止</h2>
      <p>
        我們保留隨時新增、修改、暫停或終止本 App 全部或部分服務的權利,
        且無須事先個別通知。若你違反本條款,我們得隨時終止對你的授權。
        服務終止後,本條款中依其性質應繼續有效之條款(如免責聲明、
        智慧財產權)仍持續適用。
      </p>

      <h2 id="law">七、準據法與管轄</h2>
      <p>
        本條款之解釋與適用,以及因本 App 所生之爭議,均以
        <strong>中華民國法律</strong>為準據法。
        因本條款所生之爭議,雙方同意以臺灣臺北地方法院為第一審管轄法院。
      </p>

      <h2 id="contact">八、聯絡我們</h2>
      <p>
        如對本使用條款有任何疑問,歡迎透過以下方式與我們聯絡:
      </p>
      <ul>
        <li>
          Email:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </li>
        <li>
          Threads:{" "}
          <a href={THREADS_URL} target="_blank" rel="noopener noreferrer">
            {THREADS_HANDLE}
          </a>
        </li>
      </ul>

      <hr className="my-12 border-border" />

      <details className="rounded-xl border border-border bg-card p-4">
        <summary className="cursor-pointer font-semibold">
          English Version (Terms of Service)
        </summary>
        <div className="mt-4">
          <p>
            Welcome to “{APP_NAME_ZH}” ({APP_NAME_EN}, the “App”). By
            downloading, installing, or using the App, you acknowledge that you
            have read, understood, and agree to be bound by these Terms of
            Service. If you do not agree, please do not use the App.
          </p>

          <h3>1. Description of Service</h3>
          <p>
            The App is a mobile application that helps users learn TOEIC English
            vocabulary, offering features such as vocabulary study, quiz
            practice, audio pronunciation, and learning-progress tracking. We
            may add, modify, or remove features from time to time.
          </p>

          <h3>2. Scope of License</h3>
          <p>
            Subject to your compliance with these Terms, we grant you a limited,
            non-exclusive, non-transferable, revocable license to use the App on
            devices you own for <strong>personal, non-commercial</strong>{" "}
            learning purposes. You may not:
          </p>
          <ul>
            <li>
              Use the App or its content for any commercial sale, resale, or
              distribution.
            </li>
            <li>
              Reverse engineer, decompile, crack, or attempt to obtain the
              source code of the App.
            </li>
            <li>
              Remove or alter any copyright, trademark, or other proprietary
              notices in the App.
            </li>
            <li>
              Use any bot, scraper, or other automated means to extract content
              in bulk.
            </li>
          </ul>

          <h3>3. In-App Purchases and Refunds</h3>
          <p>
            The App offers a free version and a paid “Unlimited” version. When
            purchasing paid features, payment is processed by the Apple App
            Store or Google Play Store and charged to the account and payment
            method associated with your store.
          </p>
          <p>
            <strong>
              All refunds are handled according to the refund policies of the
              Apple or Google store
            </strong>{" "}
            and are not processed directly by the App. To request a refund,
            please do so through the store you used to make the purchase. For
            subscription-based purchases, renewal and cancellation are also
            governed by the store’s rules.
          </p>

          <h3>4. Disclaimer</h3>
          <p>
            The learning content provided by the App is{" "}
            <strong>for supplementary learning purposes only</strong>. While we
            strive to ensure accuracy, we do not guarantee that it is entirely
            error-free, current, or suitable for your individual needs.{" "}
            <strong>
              The App does not guarantee that your TOEIC score will improve or
              reach any particular level.
            </strong>{" "}
            The App is provided on an “as is” and “as available” basis. To the
            maximum extent permitted by law, we make no express or implied
            warranties of merchantability, fitness for a particular purpose, or
            non-infringement.
          </p>

          <h3>5. Intellectual Property</h3>
          <p>
            The App and all text, vocabulary data, example sentences, audio,
            interface design, trademarks, and software contained within it are
            owned by us or our licensors and are protected by copyright and
            related laws. Except for the rights expressly granted in these
            Terms, you acquire no other rights.
          </p>

          <h3>6. Changes to and Termination of Service</h3>
          <p>
            We reserve the right to add, modify, suspend, or terminate all or
            part of the App’s service at any time without prior individual
            notice. If you violate these Terms, we may terminate your license at
            any time. After termination, provisions that by their nature should
            survive (such as the disclaimer and intellectual property clauses)
            will continue to apply.
          </p>

          <h3>7. Governing Law and Jurisdiction</h3>
          <p>
            These Terms, their interpretation and application, and any disputes
            arising from the App are governed by the{" "}
            <strong>laws of the Republic of China (Taiwan)</strong>. The parties
            agree that the Taiwan Taipei District Court shall be the court of
            first instance for any disputes arising from these Terms.
          </p>

          <h3>8. Contact Us</h3>
          <p>
            If you have any questions about these Terms of Service, contact us
            via:
          </p>
          <ul>
            <li>
              Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </li>
            <li>
              Threads:{" "}
              <a href={THREADS_URL} target="_blank" rel="noopener noreferrer">
                {THREADS_HANDLE}
              </a>
            </li>
          </ul>
        </div>
      </details>
    </LegalPage>
  );
}

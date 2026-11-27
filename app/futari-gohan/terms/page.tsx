import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "ふたりのお願い 利用規約",
  alternates: { canonical: "/futari-gohan/terms" },
  description: "iOSアプリ「ふたりのお願い」の利用条件を定める利用規約です。",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "ManyConnection合同会社",
    title: "ふたりのお願い 利用規約｜ManyConnection合同会社",
    description: "iOSアプリ「ふたりのお願い」の利用条件を定める利用規約です。",
    url: "https://manyconnection.co.jp/futari-gohan/terms",
  },
}

export default function FutariGohanTermsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="relative isolate overflow-hidden pt-32 pb-24">
        <div className="container mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mb-8 flex items-baseline gap-4 border-b border-foreground pb-4">
            <span className="font-mono text-xs tracking-[0.25em] text-foreground">03</span>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">Terms of Service</span>
          </div>
          <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            ふたりのお願い 利用規約
          </h1>
          <div className="space-y-8 leading-relaxed text-muted-foreground">
            <p>
              この利用規約（以下「本規約」）は、ManyConnection合同会社（以下「当社」）が提供するiOSアプリ「ふたりのお願い」（以下「本アプリ」）の利用条件を定めるものです。本アプリを利用する方（以下「利用者」）は、本規約を確認し、同意のうえでご利用ください。
            </p>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">1. 本アプリの機能</h2>
              <p>
                本アプリは、利用者が相手を招待し、相手が承認した後、質問・お願い、選択肢、回答、メモなどを相手と共有するサービスです。共有先と共有内容は、利用者が本アプリ上で行う操作に従います。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">2. アカウントと接続</h2>
              <p>
                利用者は、接続用IDを相手に伝える際、共有する相手を確認してください。招待を受けた方は、相手と接続するかを自分で判断してください。接続用IDだけでは、アカウントの認証や復旧はできません。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">3. 利用者の投稿と利用許諾</h2>
              <p className="mb-3">
                利用者が本アプリに作成・入力した文章、選択肢、回答、メモその他の情報（以下「投稿内容」）に関する権利は、利用者または正当な権利者に留保されます。
              </p>
              <p className="mb-3">
                利用者は当社に対し、本アプリを提供するために必要な範囲で、投稿内容を保存、複製、送信、表示および形式変換する、非独占的かつ無償の利用を許諾します。この許諾には、利用者が本アプリ上で共有先として指定した接続相手への表示・送信と、本アプリの運用に必要な委託先による取り扱いが含まれます。当社は投稿内容を広告や第三者への販売に利用しません。
              </p>
              <p>
                利用者は、投稿内容を入力または共有するために必要な権利・許可を有していることを表明します。他人の著作物、写真、個人情報などを含める場合は、必要な許可を得てください。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">4. 禁止事項</h2>
              <p className="mb-3">利用者は、次の行為をしてはなりません。</p>
              <ul className="ml-4 list-disc space-y-2">
                <li>法令または公序良俗に反する行為</li>
                <li>第三者の権利、プライバシーまたは名誉を侵害する行為</li>
                <li>嫌がらせ、脅迫、なりすましその他相手に不利益を与える行為</li>
                <li>本アプリの運営、サーバーまたはネットワークに支障を与える行為</li>
                <li>本アプリを不正な目的で利用する行為</li>
              </ul>
              <p className="mt-3">
                当社は、違反が疑われる場合、必要な範囲で投稿内容の削除、機能の制限または利用停止を行うことがあります。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">5. 共有と削除</h2>
              <p className="mb-3">
                利用者は、接続相手と共有する内容を確認してから送信してください。相手が閲覧した情報や、本アプリ外に保存・複製した情報は、本アプリ上で削除しても相手側から消去できないことがあります。
              </p>
              <p>
                アカウントおよびデータの削除、保存期間、委託先などの詳細は、<a className="underline underline-offset-4" href="/futari-gohan/privacy-policy">プライバシーポリシー</a>をご確認ください。アプリ内の削除操作で削除できる情報の範囲は、削除時の確認画面に表示される内容に従います。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">6. 本アプリの提供</h2>
              <p>
                当社は、保守、障害、外部サービスの停止その他の事情により、本アプリの全部または一部を一時停止・変更することがあります。当社は、継続的な提供、通知の到着または相手からの返信を保証しません。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">7. 知的財産権</h2>
              <p>
                本アプリおよび当社が提供する画面、プログラム、名称、デザイン等に関する権利は、当社または正当な権利者に帰属します。本規約は、利用者に本アプリを利用するための権利を認めるものであり、それらの権利を移転するものではありません。投稿内容の権利と利用許諾は第3条に従います。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">8. 規約の変更</h2>
              <p>
                当社は、必要に応じて本規約を変更します。変更内容と適用日を、本アプリまたは当社ウェブサイトなど適切な方法で事前に案内します。変更後の本規約に同意できない場合、利用者は本アプリの利用を終了できます。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">9. お問い合わせ</h2>
              <p>本規約に関するお問い合わせは、ManyConnection合同会社までご連絡ください。</p>
              <p className="mt-2">
                Email: <a className="underline underline-offset-4" href="mailto:tada@manyconnection.co.jp">tada@manyconnection.co.jp</a>
              </p>
            </section>

            <p className="border-t border-border pt-6 text-sm">制定日: 2026年11月19日</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

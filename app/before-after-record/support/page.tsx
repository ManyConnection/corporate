import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "ビフォーアフター記録 サポート",
  alternates: { canonical: "/before-after-record/support" },
  description: "iOSアプリ「ビフォーアフター記録｜筋トレ写真比較」の使い方とお問い合わせ先です。",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "ManyConnection合同会社",
    title: "ビフォーアフター記録 サポート｜ManyConnection合同会社",
    description: "iOSアプリ「ビフォーアフター記録｜筋トレ写真比較」の使い方とお問い合わせ先です。",
    url: "https://manyconnection.co.jp/before-after-record/support",
  },
}

export default function BeforeAfterRecordSupportPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="relative isolate overflow-hidden pt-32 pb-24">
        <div className="container mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mb-8 flex items-baseline gap-4 border-b border-foreground pb-4">
            <span className="font-mono text-xs tracking-[0.25em] text-foreground">02</span>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">Support</span>
          </div>
          <p className="mb-3 text-sm text-muted-foreground">ビフォーアフター記録｜筋トレ写真比較</p>
          <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground md:text-5xl">サポート</h1>
          <div className="space-y-8 leading-relaxed text-muted-foreground">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">写真を記録して比較する</h2>
              <ol className="list-decimal space-y-2 pl-6">
                <li>
                  「管理」でプロジェクトを作成します。複数ある場合は、「ホーム」で記録したいプロジェクトをタップして選びます。
                </li>
                <li>「撮影」でポーズを選んで撮るか、写真ライブラリから画像を選んで保存します。</li>
                <li>
                  同じプロジェクトに2枚以上の写真を保存したら「比較」を開き、比較する写真と表示方法を選びます。
                </li>
              </ol>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">カメラを使うには</h2>
              <p>
                撮影時に表示されるiOSのダイアログで、カメラへのアクセスを選べます。後で変更する場合は、端末の「設定」からこのアプリのカメラ設定を開いてください。
              </p>
            </section>

            <section className="border border-border bg-surface p-6">
              <h2 className="mb-3 text-xl font-semibold text-foreground">お問い合わせ</h2>
              <p>
                ManyConnection合同会社のアプリ窓口は{" "}
                <a className="underline underline-offset-4" href="mailto:support@manyconnection.co.jp">
                  support@manyconnection.co.jp
                </a>{" "}
                です。件名に「ビフォーアフター記録」、本文に端末名、OSバージョン、問題が起きた画面と操作をご記入ください。記録写真を添付する必要はありません。
              </p>
            </section>

            <p className="border-t border-border pt-6 text-sm">
              関連ページ:{" "}
              <Link href="/before-after-record/privacy-policy" className="underline underline-offset-4">
                プライバシーポリシー
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

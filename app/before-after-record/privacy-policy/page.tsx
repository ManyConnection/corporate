import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "ビフォーアフター記録 プライバシーポリシー",
  alternates: { canonical: "/before-after-record/privacy-policy" },
  description:
    "iOSアプリ「ビフォーアフター記録｜筋トレ写真比較」での記録の保存、カメラと写真ライブラリの利用、共有と削除について説明します。",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "ManyConnection合同会社",
    title: "ビフォーアフター記録 プライバシーポリシー｜ManyConnection合同会社",
    description:
      "iOSアプリ「ビフォーアフター記録｜筋トレ写真比較」での記録の保存、カメラと写真ライブラリの利用、共有と削除について説明します。",
    url: "https://manyconnection.co.jp/before-after-record/privacy-policy",
  },
}

export default function BeforeAfterRecordPrivacyPolicyPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="relative isolate overflow-hidden pt-32 pb-24">
        <div className="container mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mb-8 flex items-baseline gap-4 border-b border-foreground pb-4">
            <span className="font-mono text-xs tracking-[0.25em] text-foreground">01</span>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Privacy Policy
            </span>
          </div>
          <p className="mb-3 text-sm text-muted-foreground">ビフォーアフター記録｜筋トレ写真比較</p>
          <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            プライバシーポリシー
          </h1>
          <div className="space-y-8 leading-relaxed text-muted-foreground">
            <p>
              ManyConnection合同会社が提供する本アプリで、記録に使う情報をどのように扱うかを説明します。
            </p>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">記録の保存</h2>
              <p>
                撮影した写真と、写真ライブラリから選んで取り込んだ写真は、端末内のアプリ専用領域に保存します。プロジェクト名、カテゴリ、目標日数、記録日、ポーズは、比較・カレンダー・統計の表示に使用します。これらの記録を当社のサーバーに送信する機能はありません。端末のバックアップには、OSの設定に応じてアプリのデータが含まれる場合があります。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">カメラと写真ライブラリ</h2>
              <p>
                カメラは記録写真の撮影に、写真ライブラリは利用者が選んだ画像の取り込みに使用します。カメラへのアクセスは端末の設定から変更できます。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">共有と削除</h2>
              <p>
                比較画面から共有する場合は、プロジェクト名と比較する日付を含む文章を、利用者が選んだ共有先に渡します。「管理」でプロジェクトを削除すると、その記録とアプリ内に保存した写真が削除されます。写真ライブラリから取り込んだ写真の原本はライブラリに残ります。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">お問い合わせ</h2>
              <p>
                データの取り扱いに関するお問い合わせは{" "}
                <a className="underline underline-offset-4" href="mailto:support@manyconnection.co.jp">
                  support@manyconnection.co.jp
                </a>{" "}
                までお送りください。メールアドレスとお送りいただいた内容を、お問い合わせへの対応に使用します。
              </p>
            </section>

            <p className="border-t border-border pt-6 text-sm">
              関連ページ:{" "}
              <Link href="/before-after-record/support" className="underline underline-offset-4">
                サポート
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "一眼フォト取込 プライバシーポリシー",
  alternates: { canonical: "/ichigan-photo/privacy-policy" },
  description:
    "iOSアプリ「一眼フォト取込」での情報の取り扱い、写真の取り扱い、端末内に保存する情報について説明します。",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "ManyConnection合同会社",
    title: "一眼フォト取込 プライバシーポリシー｜ManyConnection合同会社",
    description:
      "iOSアプリ「一眼フォト取込」での情報の取り扱い、写真の取り扱い、端末内に保存する情報について説明します。",
    url: "https://manyconnection.co.jp/ichigan-photo/privacy-policy",
  },
}

export default function IchiganPhotoPrivacyPolicyPage() {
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
          <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            一眼フォト取込 プライバシーポリシー
          </h1>
          <div className="space-y-8 leading-relaxed text-muted-foreground">
            <p>
              ManyConnection合同会社は、iOSアプリ「一眼フォト取込」での情報の取り扱いを次のとおり定めます。
            </p>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">1. 収集する情報</h2>
              <p>
                本アプリは、利用者の個人情報や写真を収集しません。開発者や第三者のサーバーへの送信、広告、アクセス解析も行いません。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">2. 写真の取り扱い</h2>
              <p>
                選択した写真と動画は、カメラからiPhoneへWi-Fiで直接転送し、写真アプリの「D750」アルバムに保存します。写真ライブラリの利用許可は、この保存のためだけに使用します。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">3. 端末内に保存する情報</h2>
              <p>
                カメラの接続先、表示設定、接続用の識別子、取込済みの記録（ファイル名・サイズ・撮影日時）をiPhone内に保存します。取込済みの記録は設定画面から消去でき、アプリを削除するとすべて消えます。写真アプリに保存した写真は残ります。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">4. ローカルネットワーク</h2>
              <p>利用許可は、カメラとの接続のためだけに使用します。</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">5. お問い合わせ</h2>
              <p>ManyConnection合同会社 tada@manyconnection.co.jp</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

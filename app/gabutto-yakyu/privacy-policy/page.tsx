import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import type { Metadata } from "next"

const description = "iPhoneゲーム「ガブッと！どうぶつ野球」での情報の取り扱いについて説明します。"

export const metadata: Metadata = {
  title: "ガブッと！どうぶつ野球 プライバシーポリシー",
  alternates: { canonical: "/gabutto-yakyu/privacy-policy" },
  description,
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "ManyConnection合同会社",
    title: "ガブッと！どうぶつ野球 プライバシーポリシー｜ManyConnection合同会社",
    description,
    url: "https://manyconnection.co.jp/gabutto-yakyu/privacy-policy",
  },
}

const link = "underline underline-offset-4"

export default function GabuttoYakyuPrivacyPolicyPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="relative isolate overflow-hidden pt-32 pb-24">
        <div className="container mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mb-8 flex items-baseline gap-4 border-b border-foreground pb-4">
            <span className="font-mono text-xs tracking-[0.25em] text-foreground">01</span>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">Privacy Policy</span>
          </div>
          <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            ガブッと！どうぶつ野球 プライバシーポリシー
          </h1>
          <div className="space-y-8 leading-relaxed text-muted-foreground">
            <p>
              ManyConnection合同会社（以下「当社」）は、iPhone向けゲーム「ガブッと！どうぶつ野球」（以下「本アプリ」）での情報の取り扱いを、次のとおり定めます。
            </p>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">1. 当社が集める情報</h2>
              <p>
                本アプリを通じて、当社が利用者の個人情報を集めることはありません。会員登録は不要です。広告の表示、利用状況の分析、利用者の追跡も行いません。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">2. iPhoneの中に保存する情報</h2>
              <p className="mb-3">次の情報は、遊びの続きや設定を保つために、お使いのiPhoneの中に保存します。当社には送られません。</p>
              <ul className="ml-4 list-disc space-y-2">
                <li>試合や育成の進み具合、記録、仲間にした動物、ゲーム内のコイン</li>
                <li>音、振動、操作などの設定</li>
                <li>対戦で使う名前</li>
                <li>購入済みの商品の種類</li>
              </ul>
              <p className="mt-3">
                本アプリをiPhoneから削除すると、これらの情報も消えます。ただし、iPhoneのバックアップを使っている場合は、バックアップに残ることがあります。購入した商品は、ショップの「購入の復元」で元に戻せます。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">3. 2人で対戦するとき</h2>
              <p className="mb-3">対戦に必要な情報を、相手のiPhoneとの間でやり取りします。当社のサーバーは通りません。</p>
              <ul className="ml-4 list-disc space-y-2">
                <li>
                  <span className="font-semibold text-foreground">近くの人との対戦：</span>
                  対戦で使う名前、選んだチームや動物、投球や打撃などの試合の情報を送ります。名前は、対戦を探している近くのiPhoneにも表示されます。本名などは入力しないでください。相手を探して接続するため、iPhoneの「ローカルネットワーク」の許可を使います。
                </li>
                <li>
                  <span className="font-semibold text-foreground">ネットでの対戦：</span>
                  Appleの「Game Center」を使います。Game Centerの表示名が相手に見えます。チームや動物、試合の情報も相手に送ります。Game Centerでの情報の取り扱いは、
                  <a className={link} href="https://www.apple.com/jp/legal/privacy/" target="_blank" rel="noopener noreferrer">Appleのプライバシーポリシー</a>
                  をご覧ください。
                </li>
              </ul>
              <p className="mt-3">
                ローカルネットワークの許可は、iPhoneの「設定」からいつでも変えられます。許可しなくても、1人用の遊び方は楽しめます。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">4. アプリ内で購入するとき</h2>
              <p>
                支払いはAppleが処理します。当社が、クレジットカード番号などの支払い情報を受け取ることはありません。本アプリは、購入した商品を使えるようにするため、Appleから購入の確認結果を受け取り、購入済みの商品の種類をiPhoneの中に保存します。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">5. Appleから当社に届く情報</h2>
              <p>
                iPhoneの設定で「アプリデベロッパと共有」をオンにしている場合、アプリが異常終了したときの記録や利用状況が、Appleを通じて当社に提供されることがあります。不具合を直すためにだけ使います。この設定は、iPhoneの「設定」からいつでも変えられます。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">6. お問い合わせをいただいたとき</h2>
              <p>
                メールやお問い合わせフォームでご連絡いただいた場合、メールアドレスやお問い合わせの内容を、返信と対応のために使います。法令で求められた場合などを除き、ご本人の同意なく第三者に提供しません。削除を希望される場合は、下記の連絡先へお知らせください。
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">7. お子さまの利用について</h2>
              <p>本アプリは、お子さまからも個人情報を集めません。未成年の方がアプリ内で購入するときは、保護者の許可をもらってください。</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">8. 内容の変更</h2>
              <p>本ポリシーの内容を変えたときは、このページに新しい内容と更新日を載せます。</p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-foreground">9. お問い合わせ先</h2>
              <p>ManyConnection合同会社</p>
              <p className="mt-2">
                Email: <a className={link} href="mailto:tada@manyconnection.co.jp">tada@manyconnection.co.jp</a>
              </p>
            </section>

            <p className="border-t border-border pt-6 text-sm">制定日: 2026年12月22日</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

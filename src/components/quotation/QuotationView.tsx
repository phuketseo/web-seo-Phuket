import Link from "next/link";
import {
  Check,
  Phone,
  ShieldCheck,
  Wallet,
  Layers,
  FileCheck,
} from "lucide-react";
import { CopyPhraseButton } from "@/components/quotation/CopyPhraseButton";
import { HomeSection, HomeSectionHeader } from "@/components/home/HomeSection";
import { MarketingBreadcrumb } from "@/components/MarketingBreadcrumb";
import {
  quotationAdSpendIntro,
  quotationAdSpendNote,
  quotationAdSpendRows,
  quotationCta,
  quotationExclusions,
  quotationHero,
  quotationMonthlyItems,
  quotationPackages,
  quotationPackagesIntro,
  quotationPlatformTerms,
  quotationSetupItems,
  quotationTerms,
} from "@/lib/quotation-content";
import { lineContactUrl, siteConfig } from "@/lib/utils";

const highlightIcons = [Layers, ShieldCheck, Wallet, FileCheck] as const;

const LINE_PATH =
  "M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.070 9.436-6.975C23.176 14.393 24 12.458 24 10.314";

function LineGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d={LINE_PATH} />
    </svg>
  );
}

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 leading-relaxed">
          <Check size={16} className="mt-1 shrink-0 text-indigo-600" strokeWidth={2.5} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function QuotationView() {
  const lineUrl = lineContactUrl();

  return (
    <div className="pt-[var(--site-header-height)]">
      <div className="border-b border-slate-100/80 bg-white">
        <div className="container-custom py-3">
          <MarketingBreadcrumb
            items={[
              { label: "หน้าแรก", href: "/" },
              { label: "ราคา", href: "/pricing" },
              { label: "ใบเสนอราคา" },
            ]}
          />
        </div>
      </div>

      <section className="hero-gradient border-b border-slate-100/80">
        <div className="container-custom py-10 sm:py-14 lg:py-16">
          <div className="max-w-4xl">
            <p className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-600 mb-5">
              {quotationHero.badge}
            </p>
            <h1 className="hero-lcp text-[1.85rem] sm:text-4xl lg:text-[2.75rem] font-bold text-slate-900 leading-[1.15] tracking-[-0.03em] mb-4">
              {quotationHero.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-[1.75] max-w-3xl mb-8">
              {quotationHero.subtitle}
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {quotationHero.highlights.map((item, index) => {
                const Icon = highlightIcons[index];
                return (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white/90 px-4 py-3.5"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <Icon size={18} />
                    </span>
                    <p className="text-sm font-medium text-slate-800 leading-relaxed">{item}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <HomeSection id="packages" variant="white" containerClass="max-w-6xl">
        <HomeSectionHeader
          eyebrow="แพ็กเกจและราคา"
          title="ตารางเปรียบเทียบแพ็กเกจและราคาค่าบริการ"
          description={quotationPackagesIntro}
          className="max-w-3xl"
        />

        <div className="hidden lg:block overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">แพ็กเกจ</th>
                <th className="px-4 py-3 font-semibold">ระยะสัญญา</th>
                <th className="px-4 py-3 font-semibold">ค่าบริการ / เดือน</th>
                <th className="px-4 py-3 font-semibold">ราคารวมทั้งสัญญา</th>
                <th className="px-4 py-3 font-semibold">ประหยัดเทียบรายเดือน</th>
                <th className="px-4 py-3 font-semibold">เหมาะสำหรับ</th>
              </tr>
            </thead>
            <tbody>
              {quotationPackages.map((pkg) => (
                <tr
                  key={pkg.id}
                  className={
                    pkg.recommended
                      ? "bg-indigo-50/70 border-t border-indigo-100"
                      : "border-t border-slate-100"
                  }
                >
                  <td className="px-4 py-4 font-semibold text-slate-900">
                    {pkg.name}
                    {pkg.recommended ? (
                      <span className="ml-2 inline-flex rounded-full bg-indigo-600 px-2 py-0.5 text-[11px] font-medium text-white">
                        แนะนำ
                      </span>
                    ) : null}
                  </td>
                  <td className="px-4 py-4 text-slate-700">{pkg.duration}</td>
                  <td className="px-4 py-4 font-semibold tabular-nums text-slate-900">
                    {pkg.monthlyPrice} บาท
                  </td>
                  <td className="px-4 py-4 tabular-nums text-slate-800">{pkg.totalPrice} บาท</td>
                  <td className="px-4 py-4 tabular-nums text-slate-800">{pkg.savings}</td>
                  <td className="px-4 py-4 text-slate-600 leading-relaxed">{pkg.suitableFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-4 lg:hidden">
          {quotationPackages.map((pkg) => (
            <article
              key={pkg.id}
              className={`rounded-2xl border p-5 ${
                pkg.recommended
                  ? "border-indigo-300 bg-indigo-50/50 shadow-sm"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900">{pkg.name}</h3>
                {pkg.recommended ? (
                  <span className="inline-flex rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-medium text-white">
                    แนะนำ
                  </span>
                ) : null}
              </div>
              <p className="text-3xl font-bold tabular-nums text-slate-900">
                {pkg.monthlyPrice}
                <span className="ml-1 text-sm font-medium text-slate-500">บาท / เดือน</span>
              </p>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">ระยะสัญญา</dt>
                  <dd className="font-medium text-slate-800">{pkg.duration}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">ราคารวมทั้งสัญญา</dt>
                  <dd className="font-medium tabular-nums text-slate-800">{pkg.totalPrice} บาท</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">ประหยัดเทียบรายเดือน</dt>
                  <dd className="font-medium tabular-nums text-slate-800">{pkg.savings}</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">{pkg.suitableFor}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 sm:p-6">
          <h3 className="mb-3 text-base font-bold text-slate-900">เงื่อนไขแพลตฟอร์มและจำนวนบัญชี</h3>
          <CheckList items={quotationPlatformTerms} />
        </div>
      </HomeSection>

      <HomeSection id="scope" variant="muted" containerClass="max-w-6xl">
        <HomeSectionHeader
          eyebrow="ขอบเขตงาน"
          title="ขอบเขตการทำงานในแพ็กเกจ"
          description="เดือนแรกใช้วางแผนและตั้งค่าระบบ จากนั้นดูแลแคมเปญต่อเนื่องทุกเดือนตามขอบเขตที่ตกลง"
          className="max-w-3xl"
        />
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-600">
              เดือนที่ 1
            </p>
            <h3 className="mb-4 text-xl font-bold text-slate-900">วางแผนและตั้งค่าเริ่มต้น (Setup)</h3>
            <CheckList items={quotationSetupItems} />
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-600">
              ทุกเดือน
            </p>
            <h3 className="mb-4 text-xl font-bold text-slate-900">การดูแลต่อเนื่องทุกเดือน</h3>
            <CheckList items={quotationMonthlyItems} />
          </article>
        </div>
      </HomeSection>

      <HomeSection id="ad-spend" variant="white" containerClass="max-w-6xl">
        <HomeSectionHeader
          eyebrow="งบโฆษณา"
          title="งบโฆษณาที่แนะนำ (ชำระแยกจากค่าบริการ)"
          description={quotationAdSpendIntro}
          className="max-w-3xl"
        />
        <div className="grid gap-4 md:grid-cols-2">
          {quotationAdSpendRows.map((row) => (
            <article key={row.type} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-bold text-slate-900">{row.type}</h3>
              <p className="mt-1 text-sm text-slate-500">{row.examples}</p>
              <p className="mt-4 text-2xl font-bold tabular-nums text-indigo-700">{row.budget}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{row.note}</p>
            </article>
          ))}
        </div>
        <p className="mt-5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm leading-relaxed text-slate-700">
          {quotationAdSpendNote}
        </p>
      </HomeSection>

      <HomeSection id="exclusions" variant="muted" containerClass="max-w-6xl">
        <HomeSectionHeader
          eyebrow="ขอบเขตที่ไม่รวม"
          title="สิ่งที่ไม่รวมในแพ็กเกจ"
          description="รายการด้านล่างอยู่นอกค่าบริการดูแลโฆษณา และจะแจ้งราคาก่อนเริ่มทุกครั้งหากลูกค้าต้องการเพิ่ม"
          className="max-w-3xl"
        />
        <ul className="space-y-3">
          {quotationExclusions.map((item) => (
            <li
              key={item}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm sm:text-base leading-relaxed text-slate-700"
            >
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-slate-600">
          หากต้องการเว็บไซต์แยกจากแพ็กโฆษณา ดูรายละเอียดที่{" "}
          <Link href="/pricing" className="font-medium text-violet-600 hover:underline underline-offset-2">
            หน้าราคาบริการ
          </Link>
          {" · "}
          <Link
            href="/services/web-design"
            className="font-medium text-violet-600 hover:underline underline-offset-2"
          >
            รับทำเว็บไซต์ภูเก็ต
          </Link>
        </p>
      </HomeSection>

      <HomeSection id="terms" variant="white" containerClass="max-w-6xl">
        <HomeSectionHeader
          eyebrow="เงื่อนไข"
          title="เงื่อนไขการให้บริการ"
          description="อ่านเงื่อนไขทั้ง 7 ข้อก่อนยืนยันเริ่มงาน เพื่อให้ขอบเขต ความคาดหวัง และกรรมสิทธิ์บัญชีชัดเจนทั้งสองฝ่าย"
          className="max-w-3xl"
        />
        <ol className="space-y-3">
          {quotationTerms.map((term, index) => (
            <li key={term.title} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-700">
                  {index + 1}
                </span>
                <div>
                  <h3 className="mb-1.5 text-base font-bold text-slate-900">{term.title}</h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600">{term.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </HomeSection>

      <HomeSection id="confirm" variant="gradient" containerClass="max-w-3xl">
        <HomeSectionHeader
          eyebrow="ยืนยันเริ่มงาน"
          title="ขั้นตอนการยืนยันเริ่มงาน"
          description={quotationCta.intro}
          centered
        />
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-center shadow-sm">
          <p className="text-sm text-slate-500 mb-3">พิมพ์ตอบกลับว่า</p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
            “{quotationCta.phrase}”
          </p>
          <div className="mb-5 flex justify-center">
            <CopyPhraseButton phrase={quotationCta.phrase} />
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600 mb-7">
            {quotationCta.followUp}
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a
              href={lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-green justify-center text-base px-8 py-4"
            >
              <LineGlyph className="h-5 w-5" />
              ทัก LINE {siteConfig.line}
            </a>
            <a href={`tel:${siteConfig.phone}`} className="btn-pill justify-center text-base px-8 py-4">
              <Phone size={18} />
              {quotationCta.phoneLabel}: {siteConfig.phone}
            </a>
          </div>
          <p className="mt-6 text-sm text-slate-500">
            {quotationCta.websiteLabel}: {quotationCta.website}
          </p>
          <p className="mt-3 text-sm text-slate-600">
            ดูช่องทางอื่นได้ที่{" "}
            <Link href="/contact" className="font-medium text-violet-600 hover:underline underline-offset-2">
              ติดต่อเรา
            </Link>
            {" · "}
            <Link
              href="/services/google-ads"
              className="font-medium text-violet-600 hover:underline underline-offset-2"
            >
              รับทำ Google Ads ภูเก็ต
            </Link>
            {" · "}
            <Link
              href="/services/facebook-ads"
              className="font-medium text-violet-600 hover:underline underline-offset-2"
            >
              รับยิงแอด Facebook ภูเก็ต
            </Link>
          </p>
        </div>
      </HomeSection>
    </div>
  );
}

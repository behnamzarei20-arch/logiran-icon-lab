import React, { useEffect, useState } from "react";
import { LoadingSpinner, SpinnerVariant } from "../components/ui/LoadingSpinner";
import { ActionButton, PageLoader } from "../components/ui/LoadingOverlayAndButton";

const variants: { id: SpinnerVariant; title: string; description: string }[] = [
  { id: "ring", title: "حلقه چرخان", description: "حلقه کامل با چرخش یکنواخت؛ پین در مرکز قرار دارد." },
  { id: "arc", title: "قوس باز و بسته‌شونده", description: "قوس متحرک با انیمیشن نرم سبک Material؛ پین در مرکز قرار دارد." },
  { id: "dots", title: "نقطه‌ای", description: "هشت نقطه با حرکت دورانی و شدت متفاوت؛ پین در مرکز قرار دارد." },
];

export const SpinnerUsageExample: React.FC = () => {
  const [submitting, setSubmitting] = useState(false);
  const [pageLoading, setPageLoading] = useState(false);

  useEffect(() => {
    if (!submitting) return;
    const timer = window.setTimeout(() => setSubmitting(false), 1400);
    return () => window.clearTimeout(timer);
  }, [submitting]);

  useEffect(() => {
    if (!pageLoading) return;
    const timer = window.setTimeout(() => setPageLoading(false), 1800);
    return () => window.clearTimeout(timer);
  }, [pageLoading]);

  return (
    <main dir="rtl" className="mx-auto min-h-screen w-full max-w-5xl px-4 py-8 sm:px-6">
      <header className="mb-8 flex items-center justify-between gap-4">
        <div>
          <div className="text-xl font-black tracking-[0.18em] text-[#032E5C]">LOGIRAN</div>
          <p className="mt-1 text-xs text-slate-500">آزمایشگاه مستقل لودینگ</p>
        </div>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-500">
          پیش‌نمایش مستقل
        </span>
      </header>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <h1 className="text-xl font-bold text-[#032E5C] sm:text-2xl">سه مدل لودینگ LOGIRAN</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">
          هر سه مدل با پالت رنگی برند ساخته شده‌اند و پین LOGIRAN در مرکز آن‌ها قرار دارد.
          انیمیشن پین حول محور عمودی است و شکل آن کج یا وارونه نمی‌شود.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {variants.map((item) => (
            <article key={item.id} className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 text-center">
              <LoadingSpinner variant={item.id} size="lg" tone="brand" label={item.title} />
              <h2 className="mt-5 text-sm font-bold text-[#032E5C]">{item.title}</h2>
              <p className="mt-2 text-xs leading-6 text-slate-500">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl bg-[#F2F4F7] p-5">
          <h2 className="text-sm font-bold text-[#032E5C]">نمونه استفاده در رابط کاربری</h2>
          <p className="mt-1 text-xs leading-6 text-slate-500">لودینگ داخل دکمه و لودینگ تمام‌صفحه را امتحان کن.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <ActionButton loading={submitting} onClick={() => setSubmitting(true)}>
              تایید و ذخیره
            </ActionButton>
            <ActionButton
              loading={pageLoading}
              spinnerVariant="arc"
              onClick={() => setPageLoading(true)}
              className="bg-[#FB9817] text-[#032E5C] hover:bg-[#e8890d]"
            >
              نمایش لودینگ تمام‌صفحه
            </ActionButton>
          </div>
        </div>
      </section>

      <footer className="mt-6 text-center text-xs leading-6 text-slate-400">
        این آزمایشگاه مستقل است و به اپ اصلی یا داده‌های LOGIRAN متصل نیست.
      </footer>

      <PageLoader visible={pageLoading} message="در حال بارگذاری پنل..." variant="arc" />
    </main>
  );
};
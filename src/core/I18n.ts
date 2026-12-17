export type Lang = 'en' | 'fa'

const copy = {
  en: {
    other: 'فارسی',
    title: 'See what keeps people playing. Then build it well.',
    lead: 'Eleven popular apps, taken apart into their rules and formulas. Pick one, copy its prompt and paste it into Claude with your project.',
    how: 'Choose one prompt, or add several and copy them together. Each one is written to work alongside the others.',
    read: 'Read full prompt', less: 'Show less', copy: 'Copy prompt', done: 'Copied', fail: 'Select the text to copy',
    add: 'Add to mix', remove: 'Remove', mix: 'Copy mix', clear: 'Clear',
    note: 'Based on third party video breakdowns that we have not verified. Where an app’s tactic misleads people, the prompt builds a fair version. Not affiliated with any app named.',
  },
  fa: {
    other: 'English',
    title: 'ببین چه چیزی آدم‌ها را پای بازی نگه می‌دارد، و درستش را بساز.',
    lead: 'یازده برنامه‌ی پرآوازه را باز کرده‌ایم تا آیین‌ها و فرمول‌هایشان پیدا شود. یکی را برگزین، دستورش را بردار و همراه پروژه‌ات به Claude بده.',
    how: 'یک دستور بردار، یا چند تا را کنار هم بگذار و یک‌جا بردار. هر کدام طوری نوشته شده که با دیگری جور شود.',
    read: 'همه‌ی دستور را بخوان', less: 'ببند', copy: 'برداشتن دستور', done: 'برداشته شد', fail: 'نوشته را خودت برگزین',
    add: 'به آمیزه بیفزا', remove: 'بردار از آمیزه', mix: 'برداشتن آمیزه', clear: 'پاک کن',
    note: 'بر پایه‌ی ویدیوهای دیگران که درستی‌شان را نسنجیده‌ایم. هر جا ترفند برنامه‌ای فریبنده است، دستور نسخه‌ی دادگرانه‌اش را می‌سازد. ما به هیچ‌یک از این برنامه‌ها وابسته نیستیم.',
  },
} as const

const faTags: Record<string, string> = {
  'Level Variants':'دو نسخه‌ی مرحله','Low Match':'مهره‌ی ناجور','Loss Aversion':'ترس از باختن','Payer Segments':'دسته‌ی خریداران','Price Ladder':'پلکان بها','Rewarded Ads':'آگهی پاداش‌دار',
  'Ranking':'رده‌بندی','Skip Prediction':'پیش‌بینی رد کردن','Context Signals':'نشانه‌های پیرامون','Prefetch':'پیش‌بارگیری','On-device AI':'هوش روی گوشی',
  'DDA':'سختی پویا','Pass Proximity':'نزدیکی به برد','Target Curve':'خم هدف','Smart Rewards':'پاداش هوشمند','ML Offers':'پیشنهاد ماشینی',
  'Rules Engine':'موتور آیین‌ها','Remote Config':'تنظیم از دور','A/B Testing':'آزمون دوگانه','Economy':'اقتصاد بازی','Ad Logging':'ثبت آگهی',
  'XGBoost':'XGBoost','Boost Then Kill':'اوج و زمین‌زدن','Death Algorithm':'دام باخت','Ad Value':'ارزش آگهی','Revive':'جان دوباره',
  'Embeddings':'بردار سلیقه','Attention Time':'زمان نگاه','RSR Ratio':'نسبت پسند','Photo Picker':'گزینش عکس','Upsell':'فروش افزوده',
  'Affinity Score':'امتیاز نزدیکی','Notifications':'آگاهی‌رسانی','Ad Load':'بار آگهی','Local AI':'هوش بومی','Friends First':'نخست دوستان',
  'Matchmaking':'حریف‌یابی','Bots':'ربات‌ها','K-Factor':'ضریب K','Churn Guard':'نگهداشت بازیکن','Card Balance':'ترازمندی کارت',
  'Spend Tiers':'رده‌ی خرج','Near Miss':'باخت لب‌مرزی','Pacing':'آهنگ پیشرفت','Win Streaks':'برد پیاپی',
  'RTP':'سهم بازگشت','Onboarding Script':'آغاز از پیش نوشته','Drop Odds':'بخت جایزه','Events':'رویدادها',
  'Price History':'پیشینه‌ی بها','Fake Discounts':'ارزان‌نمایی','Timers':'شمارش وارونه','Stock Claims':'ادعای موجودی','Deal Finder':'یابنده‌ی ارزانی',
}

export class I18n {
  constructor(readonly lang: Lang) {}
  get dir() { return this.lang === 'fa' ? 'rtl' : 'ltr' }
  get t() { return copy[this.lang] }
  tag(name: string) { return this.lang === 'fa' ? faTags[name] ?? name : name }
  next() { return new I18n(this.lang === 'fa' ? 'en' : 'fa') }
}

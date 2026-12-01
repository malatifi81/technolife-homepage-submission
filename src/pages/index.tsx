import type { GetServerSideProps } from 'next';
import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Help from '@/components/Help';
import { ModuleRenderer, Seo } from '@/components/Modules';
import { modules } from '@/data';
import { currentTime } from '@/utils/clock';

/** زمان سرور را به صفحه می‌دهد تا قیمت‌های وابسته به مهلت در HTML اولیه هم درست باشند */
export const getServerSideProps: GetServerSideProps<{ serverNow: number }> = async () => ({
  props: { serverNow: currentTime(process.env.NEXT_PUBLIC_CLOCK_START) },
});

export default function Home() {
  return (
    <>
      <Head>
        <title>Technolife Homepage | بازسازی آموزشی صفحه اصلی فروشگاه</title>
        <meta
          name="description"
          content="پروژه آموزشی مهندسی نرم‌افزار: بازسازی غیررسمی صفحه اصلی یک فروشگاه اینترنتی کالای دیجیتال."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Technolife Homepage (پروژه آموزشی)" />
        <meta property="og:locale" content="fa_IR" />
        <link rel="manifest" href="/manifest.webmanifest" />
      </Head>
      <a href="#main" className="skip">
        پرش به محتوای اصلی
      </a>
      <Header />
      <main id="main">
        <h1 className="srOnly">Technolife Homepage — بازسازی آموزشی صفحه اصلی فروشگاه</h1>
        {modules.map((m) => (
          <ModuleRenderer key={m.id} module={m} />
        ))}
        <Seo />
      </main>
      <Footer />
      <Help />
    </>
  );
}

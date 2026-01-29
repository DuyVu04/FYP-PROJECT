/** @format */
// import { locales } from '@/i18n';
// import { AntdRegistry } from '@ant-design/nextjs-registry';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';


// export async function generateStaticParams() {
//     return locales.map((l) => ({ locale: l }));
// }



export default async function LocaleLayout({
	children,
	params
}: {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const messages = await getMessages(); // có messages/vi.json & en.json

	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	return (
		<NextIntlClientProvider messages={messages}>
			{/* <AntdRegistry> */}
			{children}
			{/* </AntdRegistry> */}
		</NextIntlClientProvider>
	);
}

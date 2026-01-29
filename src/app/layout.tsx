/** @format */
/**
 * Review for template by daoquang:
 *
 * - Uses Next.js app directory conventions and server components.
 * - Metadata is well-structured for SEO and social sharing, but placeholders should be replaced with actual values.
 * - Locale is dynamically set from cookies, defaulting to 'vi'.
 * - Uses Tailwind CSS for styling via globals.css.
 * - Applies global styles and ensures minimum viewport height.
 * - Consider moving inline styles and scripts to separate files for maintainability.
 * - Good use of TypeScript types for props.
 */
import './globals.css'
import { Metadata } from 'next';
// import { cookies } from 'next/headers';
import ReduxProvider from '@/lib/ReduxProvider';
import { ThemeProvider } from '@/components/features/theme/ThemeProvider';
import { Inter, Playfair_Display } from 'next/font/google';
import { ToastProvider } from '@/components/base/ToastProvider';

export const metadata: Metadata = {
	title: 'Fast Elearning', // Replace  with your website name
	description: 'Help you overcome barier in study english', // Description of your website
	icons: {
		icon: '/favicon.ico', // Path to your favicon
	},
	openGraph: {
		title: '',
		description: ' - ',
		url: 'https://yourwebsite.com', // Replace with your website URL
		siteName: '',
		images: [
			{
				url: 'https://yourwebsite.com/og-image.jpg', // Path to your Open Graph image
				width: 800,
				height: 600,
			},
		],
		locale: 'vi_VN', // Replace with appropriate locale
		type: 'website',
	},
};
const inter = Inter({
	subsets: ['latin'],
	variable: '--font-inter', // Biến CSS cho font không chân
});

const playfair = Playfair_Display({
	subsets: ['latin'],
	variable: '--font-playfair', // Biến CSS cho font trang nhã
});

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	// const getLocale = async () => {
	// 	const cookieStore = await cookies();
	// 	return cookieStore.get('NEXT_LOCALE')?.value || 'vi';
	// };
	// const locale = await getLocale();

	return (
		<html lang="vi" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
			<head />
			<body className='m-0 p-0 antialiased'>
				<div className='min-h-screen bg-background text-foreground main-container'>
					<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
						<ReduxProvider>
							{children}
							<ToastProvider />
						</ReduxProvider>
					</ThemeProvider>
				</div>
			</body>
		</html>
	);
}

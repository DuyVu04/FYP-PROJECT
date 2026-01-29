'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useTransition } from 'react';

const LanguageSwitcher = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const switchLocale = (locale: string) => {
    startTransition(() => {
      // Extract current locale from pathname and replace it
      const segments = pathname.split('/');
      if (segments[1] && ['vi', 'en'].includes(segments[1])) {
        segments[1] = locale;
      } else {
        segments.splice(1, 0, locale);
      }
      
      router.replace(segments.join('/'));
    });
  };

  // Determine current locale from pathname
  const currentLocale = pathname.startsWith('/en') ? 'en' : 'vi';

  return (
    <div className="relative">
      <select
        value={currentLocale}
        onChange={(e) => switchLocale(e.target.value)}
        className="bg-transparent border border-gray-300 dark:border-gray-600 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        disabled={isPending}
      >
        <option value="vi">Tiếng Việt</option>
        <option value="en">English</option>
      </select>
      {isPending && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="ml-2">...</span>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
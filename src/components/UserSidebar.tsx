"use client";
import React from 'react'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useDispatch } from 'react-redux';
import { removeAuth } from '@/store/reducers/auth-reducers';
import handleAPI from '@/apis/handleAPI';
import {
  LayoutDashboard,
  BookOpen,
  Settings,
  LogOut,
  User
} from "lucide-react";

const UserSidebar = () => {
  const pathname = usePathname();
  const locale = useLocale();
  const dispatch = useDispatch();
  const t = useTranslations("user.sidebar");

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: t("dashboard"),
      href: `/${locale}/protected/user/dashboard`,
    },
    {
      icon: BookOpen,
      label: t("courses"),
      href: `/${locale}/protected/user/courses`,
    },
    {
      icon: User,
      label: t("profile"),
      href: `/${locale}/protected/user/profile`,
    },
    {
      icon: Settings,
      label: t("settings"),
      href: `/${locale}/protected/user/settings`,
    },
  ];

  const handleLogout = async () => {
    try {
      // 1. Gọi API logout để backend xử lý (cookie sẽ tự động gửi kèm)
      await handleAPI('/auth/logout', {}, 'post');

      // 2. Clear Redux state
      dispatch(removeAuth(undefined));

      // 3. Redirect về login
      window.location.href = `/${locale}/login`;
    } catch (error) {
      console.error('Logout error:', error);
      // Vẫn redirect ngay cả khi có lỗi
      dispatch(removeAuth(undefined));
      window.location.href = `/${locale}/login`;
    }
  };

  return (
    <aside className="w-64 bg-card text-card-foreground flex flex-col h-screen sticky top-0 border-r border-border transition-colors duration-300">
      {/* Logo Section */}
      <div className="p-6 flex items-center gap-3 border-b border-border">
        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-primary-foreground">
          <BookOpen size={18} />
        </div>
        <div>
          <h1 className="text-sm font-bold text-foreground uppercase tracking-wider">Scholar User</h1>
          <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">Learning Portal</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 mt-2">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${isActive
                      ? "bg-secondary text-secondary-foreground font-semibold"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                    }`}
                >
                  <Icon size={20} className={isActive ? "text-primary" : "group-hover:text-foreground"} />
                  <span className="text-sm font-medium">{item.label}</span>
                  {isActive && <div className="ml-auto w-1 h-4 rounded-full bg-primary" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-border">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all duration-200"
        >
          <LogOut size={20} />
          <span className="text-sm font-medium">{t("logout")}</span>
        </button>
      </div>
    </aside>
  )
}

export default UserSidebar
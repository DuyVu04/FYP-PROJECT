"use client";
import React from 'react'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useDispatch } from 'react-redux';
import { removeAuth } from '@/store/reducers/auth-reducers';
import axiosClient, { setLoggingOut } from '@/apis/axiosClient';
import {
  LayoutDashboard,
  Users,
  Settings,
  FileText,
  LogOut,
  BookOpen
} from "lucide-react";

const AdminSidebar = () => {
  const pathname = usePathname();
  const locale = useLocale();
  const dispatch = useDispatch();
  const t = useTranslations("admin.sidebar");

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: t("dashboard"),
      href: `/${locale}/protected/admin/dashboard`,
    },
    {
      icon: Users,
      label: t("users"),
      href: `/${locale}/protected/admin/users`,
    },
    {
      icon: FileText,
      label: t("reports"),
      href: `/${locale}/protected/admin/reports`,
    },
    {
      icon: Settings,
      label: t("settings"),
      href: `/${locale}/protected/admin/settings`,
    },
  ];

  const handleLogout = async () => {
    console.log("🔴 LOGOUT CLICKED");
    console.log("🍪 Cookies BEFORE:", document.cookie);

    try {
      setLoggingOut(true);

      // Gọi API logout với full URL
      const response = await axiosClient.post('/auth/logout');
      console.log("✅ Logout response:", response);

      // Kiểm tra cookies sau khi API trả về
      console.log("🍪 Cookies AFTER API:", document.cookie);

      // Xóa Redux state
      dispatch(removeAuth(undefined));

      // QUAN TRỌNG: Dùng window.location.replace thay vì href
      // để clear cache và force reload
      window.location.replace(`/${locale}/login`);

    } catch (error) {
      console.error('❌ Logout error:', error);

      // Vẫn xóa Redux và redirect nếu API lỗi
      dispatch(removeAuth(undefined));
      window.location.replace(`/${locale}/login`);
    } finally {
      setLoggingOut(false);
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
          <h1 className="text-sm font-bold text-foreground uppercase tracking-wider">Scholar Admin</h1>
          <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">Management</p>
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
  );
}

export default AdminSidebar;
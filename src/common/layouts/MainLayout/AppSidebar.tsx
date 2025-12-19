import { cn } from "@/lib/utils";
import {
  Home,
  Bed,
  ShoppingCart,
  UserCheck,
  Package,
  Tags,
  FileText,
  CalendarCheck,
} from "lucide-react";
import { Link, useLocation } from "react-router";

import { UserRole } from "@/common/enums/UserRole";
import { getDecodedToken } from "@/utils/getDecodedToken";
import { useAuth } from "@/contexts/auth-context";

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: Home,
    allowedRoles: [
      UserRole.ADMIN,
    ],
  },
  {
    name: "Otaqlar",
    href: "/rooms",
    icon: Bed,
    allowedRoles: [
      UserRole.ADMIN,
      UserRole.RECEPTIONIST,
    ],
  },
  {
    name: "Otaq Rezervasiyası",
    href: "/reserve",
    icon: CalendarCheck,
    allowedRoles: [
      UserRole.ADMIN,
      UserRole.RECEPTIONIST,
    ],
  },
  {
    name: "Müştərilər",
    href: "/customers",
    icon: UserCheck,
    allowedRoles: [
      UserRole.ADMIN,
      UserRole.RECEPTIONIST,
    ],
  },
  {
    name: "İşçilər",
    href: "/employee",
    icon: UserCheck,
    allowedRoles: [
      UserRole.ADMIN,
    ],
  },
  {
    name: "Sifarişlər",
    href: "/orders",
    icon: ShoppingCart,
    allowedRoles: [
      UserRole.ADMIN,
      UserRole.RECEPTIONIST,
      UserRole.WAITER,
    ],
  },
  {
    name: "Məhsullar",
    href: "/products",
    icon: Package,
    allowedRoles: [
      UserRole.ADMIN,
      UserRole.RECEPTIONIST,
      UserRole.WAITER,
    ],
  },
  {
    name: "Kateqoriyalar",
    href: "/categories",
    icon: Tags,
    allowedRoles: [
      UserRole.ADMIN,
      UserRole.RECEPTIONIST,
    ],
  },
  {
    name: "Booking Rezervasiyası",
    href: "/reservations",
    icon: FileText,
    allowedRoles: [
      UserRole.ADMIN,
      UserRole.RECEPTIONIST,
    ],
  },
];


export const Sidebar = () => {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const decodedToken = getDecodedToken();

  const roles = user?.roles ?? decodedToken?.roles ?? [];
  const userRoles = roles as UserRole[];

  return (
    <div className="flex h-full w-64 flex-col bg-white shadow-lg">
      <div className="flex items-center self-center gap-2 mt-6 mb-4">
        <img src="/qr_inn_logo.png" width={70} />
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navigation.filter((item) =>
          item.allowedRoles?.some((role) => userRoles.includes(role))
        ).map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-[#DFF5E7] text-[#3E8656]"
                  : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
              )}
            >
              <item.icon
                className={cn(
                  "mr-3 h-5 w-5 flex-shrink-0",
                  isActive
                    ? "text-[#4EA36C]"
                    : "text-gray-400 group-hover:text-gray-500"
                )}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

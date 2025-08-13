import {
  FriendsIcon,
  GroupIcon,
  HouseIcon,
  MarketplaceIcon,
  MenuIcon,
  MessagerIcon,
  MonitorPlayIcon,
  NotificationIcon,
} from "@/components/layout/Icon";

export const NAV_ITEMS = [
  { id: "home", label: "Trang chủ", icon: HouseIcon, path: "/" },
  { id: "friends", label: "Bạn bè", icon: FriendsIcon, path: "/friends" },
  { id: "videos", label: "Video", icon: MonitorPlayIcon, path: "/videos" },
  {
    id: "marketplace",
    label: "Marketplace",
    icon: MarketplaceIcon,
    path: "/marketplace",
  },
  { id: "profile", label: "Nhóm", icon: GroupIcon, path: "/groups" },
];
export const ACTION_MENU_ITEMS = [
  { id: "menus", label: "Menu", icon: MenuIcon },
  { id: "messenger", label: "Messenger", icon: MessagerIcon },
  { id: "notification", label: "Thông báo", icon: NotificationIcon },
];

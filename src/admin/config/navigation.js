import {
  BellRing,
  FolderOpen,
  Image as ImageIcon,
  Images,
  LayoutDashboard,
  Megaphone,
  Tags,
  Users,
} from 'lucide-react';

export const adminNavigation = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  {
    key: 'gallery',
    label: 'Gallery',
    icon: ImageIcon,
    children: [
      { key: 'gallery-items', label: 'Gallery Items', icon: Images },
      { key: 'gallery-categories', label: 'Gallery Categories', icon: Tags },
    ],
  },
  { key: 'teachers', label: 'Teachers', icon: Users },
  {
    key: 'notifications',
    label: 'Notifications',
    icon: BellRing,
    children: [
      { key: 'notifications-items', label: 'Notification Items', icon: Megaphone },
      { key: 'notification-types', label: 'Notification Types', icon: FolderOpen },
    ],
  },
];

export function getLeafNavigationItems() {
  return adminNavigation.flatMap((item) => (item.children ? item.children : [item]));
}

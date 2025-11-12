import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: '⏳ Time Capsule',
    },
    links: [
      {
        text: 'Live Demo',
        url: 'https://time-capsule-xjtz.onrender.com',
        external: true,
      },
    ],
  };
}

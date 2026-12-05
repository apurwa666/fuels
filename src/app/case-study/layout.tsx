import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FuelMails case study: 13 partnerships in 12 weeks',
  description:
    'Building a full outbound pipeline from zero for a global health organization. No paid media. Everything came from outbound and relationship-building.',
};

export default function CaseStudyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

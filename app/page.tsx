import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://www.skatulaslatkog.com/hr',
  },
};

export default function RootPage() {
  redirect('/hr');
}

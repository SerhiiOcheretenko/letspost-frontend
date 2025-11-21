import Header from '@/components/layout/Header/Header';
import { contentContainer, contentContainerWrapper } from './layout.css';
import { api } from '@/lib/api';
import { redirect } from 'next/navigation';
import { isErrorWithCode } from '@/utils/is-error-with-code';

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  try {
    await api.get('/v1/users/me');
  } catch (error: unknown) {
    if (isErrorWithCode(error) && error.code === 401) {
      redirect('/login');
    }
    throw error;
  }

  return (
    <>
      <Header />
      <div className={contentContainerWrapper}>
        <div className={contentContainer}>{children}</div>
      </div>
    </>
  );
}

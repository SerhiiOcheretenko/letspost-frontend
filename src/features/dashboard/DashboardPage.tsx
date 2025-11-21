import { subtitle, title } from './DashboardPage.css';
import { api } from '@/lib/api';

type User = { name: string; email: string };

export async function DashboardPage() {
  const me = await api.get<User>('/v1/users/me');

  return (
    <main>
      <h1 className={title}>Welcome, {me.name}!</h1>
      <p className={subtitle}>
        We are already working on implementing new functionality. Stay tuned for
        news!
      </p>
    </main>
  );
}

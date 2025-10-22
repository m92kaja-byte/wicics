import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import LogoutButton from '@/components/admin/LogoutButton';
import { ApiError, apiFetch } from '@/lib/api';
import { AUTH_TOKEN_COOKIE } from '@/lib/auth';
import { getActiveLocale, getDictionary } from '@/lib/i18n';

type AdminSummaryResponse = {
  eventsScheduled: number;
  newSubmissions: number;
  galleriesPublished: number;
};

export default async function AdminDashboardPage() {
  const cookieStore = cookies();
  const token = cookieStore.get(AUTH_TOKEN_COOKIE)?.value;

  if (!token) {
    redirect('/admin/login');
  }

  const locale = getActiveLocale();
  const messages = await getDictionary(locale);

  let summary: AdminSummaryResponse;

  try {
    summary = await apiFetch<AdminSummaryResponse>('/api/admin/summary', {
      authToken: token,
      cache: 'no-store'
    });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect('/admin/login');
    }

    throw error;
  }

  const stats = [
    { id: 'events', label: messages.admin.stats.events, value: summary.eventsScheduled },
    { id: 'submissions', label: messages.admin.stats.submissions, value: summary.newSubmissions },
    { id: 'galleries', label: messages.admin.stats.galleries, value: summary.galleriesPublished }
  ];

  const quickActions = [
    messages.admin.actions.addEvent,
    messages.admin.actions.updateGallery,
    messages.admin.actions.sendNewsletter
  ];

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold">{messages.admin.dashboardTitle}</h1>
        <p className="text-slate-600">{messages.admin.dashboardSubtitle}</p>
      </header>
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="rounded border border-slate-200 bg-white p-4 text-center shadow-sm"
          >
            <div className="text-2xl font-semibold">{stat.value}</div>
            <div className="text-xs uppercase text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>
      <div className="space-y-4 rounded border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-medium">{messages.admin.quickActions}</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600">
          {quickActions.map((action) => (
            <li key={action}>{action}</li>
          ))}
        </ul>
        <div className="flex justify-end">
          <LogoutButton label={messages.actions.logout} />
        </div>
      </div>
    </section>
  );
}

import MeetingCard from "@/components/MeetingCard";
import { getMeetings, getMeetingsTotalPages } from "@/lib/meetings-db";
import { MeetingSearch } from "@/components/MeetingSearch";
import { Pagination } from "@/components/Pagination";
import { auth } from '@/auth';
import Link from 'next/link';
import type { Metadata } from 'next';


export const metadata: Metadata = {
  title: 'All Meetings',
  description:
    'Browse and search sacrament meeting programs, speakers, hymns, and announcements for Lynbrook Ward.',
};

export default async function MeetingsPage({
  searchParams,
}: {
  searchParams: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const params = await searchParams;

  const query = params.query ?? "";
  const requestedPage = Number(params.page ?? "1");
  const currentPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  const [meetings, totalPages, session] = await Promise.all([
    getMeetings(query, currentPage),
    getMeetingsTotalPages(query),
    auth(),
  ]);

  const canManage = Boolean(session?.user);

  return (
    <section aria-labelledby="meetings-heading">
      <MeetingSearch />
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2
          id="meetings-heading"
          className="text-xl font-semibold text-gray-900"
        >
          All Meetings
        </h2>

        {canManage && (
          <Link
            href="/meetings/new"
            className="rounded-md bg-blue-700 px-4 py-2
                 text-sm font-medium text-white
                 hover:bg-blue-800"
          >
            + Create Meeting
          </Link>
        )}
      </div>

      {meetings.length === 0 ? (
        <p className="text-gray-600">No sacrament meetings are available.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {meetings.map((meeting) => (
            <MeetingCard
            key={meeting.id}
            meeting={meeting}
            canManage={canManage} />
          ))}
          <Pagination totalPages={totalPages} />
        </div>
      )}
    </section>
  );
}

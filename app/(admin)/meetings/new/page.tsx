import { Suspense } from 'react';
import MeetingForm from '@/components/MeetingForm';
import { requireAuth } from '@/lib/auth-guard';

async function NewMeetingContent() {
  await requireAuth();

  return (
    <section aria-labelledby="new-meeting-heading">
      <h1
        id="new-meeting-heading"
        className="mb-6 text-2xl font-bold text-gray-900"
      >
        Create Meeting
      </h1>

      <MeetingForm />
    </section>
  );
}

export default function NewMeetingPage() {
  return (
    <Suspense
      fallback={
        <p role="status" className="text-gray-600">
          Loading...
        </p>
      }
    >
      <NewMeetingContent />
    </Suspense>
  );
}
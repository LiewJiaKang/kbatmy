import { Outlet, createFileRoute, notFound } from '@tanstack/react-router';

import { findSubject } from '#/lib/subjects';

export const Route = createFileRoute('/_protected/_dashboard/dashboard/$subject')({
  ssr: false,
  beforeLoad: ({ params }) => {
    if (!findSubject(params.subject)) throw notFound();
  },
  component: Outlet,
});

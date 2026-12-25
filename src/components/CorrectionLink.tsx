import { useLocation } from 'react-router';
import { site } from '../data/site';

export default function CorrectionLink({
  title,
  anchor,
}: {
  title: string;
  anchor?: string;
}) {
  const { pathname } = useLocation();
  const endpoint = site.correctionIssueUrl;
  if (!endpoint) return null;
  const page = new URL(pathname, site.url);
  if (anchor) page.hash = anchor;
  const issue = new URL(endpoint);
  issue.searchParams.set('title', 'Correction: ' + title);
  issue.searchParams.set(
    'body',
    `Page: ${title}\nURL: ${page.href}\n\nSuggested correction:\n\nPublic source (if available):\n`
  );
  return (
    <a className="text-sm text-ed-navy underline" href={issue.href}>
      Suggest a correction on GitHub
    </a>
  );
}

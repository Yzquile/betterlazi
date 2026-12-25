import { Link } from 'react-router';
import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { site } from '../data/site';

const linkClass = 'text-ed-navy underline underline-offset-4';

export default function About() {
  return (
    <main className="flex-grow">
      <SEO title="About BetterLazi" />
      <Section>
        <Breadcrumbs />
        <div className="max-w-3xl">
          <h1 className="mt-6 font-display text-4xl font-bold">
            About BetterLazi
          </h1>
          <p className="mt-5 text-lg leading-relaxed">{site.description}</p>
          <p className="mt-4 leading-relaxed">
            We bring public information about Lazi together so residents can
            find services, contact offices, explore their barangays, and
            understand local government records. BetterLazi is
            community-maintained and operates independently of the municipal
            government.
          </p>

          <h2 className="mt-10 font-display text-2xl font-semibold">
            Maintainer
          </h2>
          <p className="mt-3 leading-relaxed">
            BetterLazi is maintained by{' '}
            <a href="https://github.com/Yzquile" className={linkClass}>
              @Yzquile
            </a>
            . The project is open source, and its code is available in the{' '}
            <a href={site.repository} className={linkClass}>
              BetterLazi repository
            </a>
            .
          </p>

          <h2 className="mt-10 font-display text-2xl font-semibold">
            Information and sources
          </h2>
          <p className="mt-3 leading-relaxed">
            Pages link to the public records they use, including publications
            from the Philippine Statistics Authority, government directories,
            agency announcements, and audit reports. Dates identify the census,
            document, or event being described. Details awaiting confirmation
            are marked on the relevant page.
          </p>
          <p className="mt-3 leading-relaxed">
            Office schedules, service availability, fees, and application
            windows can change. Use the published office contacts to confirm
            arrangements before making a visit or submitting an application.
          </p>

          <h2 className="mt-10 font-display text-2xl font-semibold">
            Explore Lazi
          </h2>
          <ul className="mt-3 space-y-3">
            <li>
              <Link to="/directory" className={linkClass}>
                Find an office or facility
              </Link>
            </li>
            <li>
              <Link to="/services" className={linkClass}>
                Browse service guides
              </Link>
            </li>
            <li>
              <Link to="/map" className={linkClass}>
                Explore the barangay map
              </Link>
            </li>
            <li>
              <Link
                to="/government/reports-and-statistics/population-and-barangays"
                className={linkClass}
              >
                View population figures and their sources
              </Link>
            </li>
          </ul>

          <h2 className="mt-10 font-display text-2xl font-semibold">
            Contribute
          </h2>
          <p className="mt-3 leading-relaxed">
            Contributions can improve public information, translations,
            accessibility, and the application. When suggesting a content
            change, include the affected page and a dated public source. Visit
            the{' '}
            <a href={site.repository} className={linkClass}>
              repository
            </a>{' '}
            to review the code and contribution information.
          </p>

          <h2 className="mt-10 font-display text-2xl font-semibold">
            Acknowledgments
          </h2>
          <p className="mt-3 leading-relaxed">
            BetterLazi began with the{' '}
            <a
              href="https://github.com/iyanski/betterlocalgov"
              className={linkClass}
            >
              Better Local Gov starter kit
            </a>{' '}
            and builds on the work of its contributors and the BetterGov.ph
            community. The repository preserves the original CC0 1.0 license.
            Reused datasets carry their own attribution and licensing
            information on the pages where they appear.
          </p>
        </div>
      </Section>
    </main>
  );
}

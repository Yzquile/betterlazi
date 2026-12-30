import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';

const faqs = [
  {
    question: 'What is BetterLazi?',
    answer:
      'BetterLazi is an independent, community-maintained civic technology portal that brings together public information about Lazi, Siquijor. It is not the official website of the municipal government.',
  },
  {
    question: 'Can I complete a government transaction on this website?',
    answer:
      'BetterLazi provides service guides, office information, and links to public sources. Confirm requirements, fees, schedules, and submission channels with the responsible office before travelling or submitting an application.',
  },
  {
    question: 'Where can I find an office or facility?',
    answer:
      'Use the Directory to search by office, service, or barangay. Municipal offices, public facilities, and their available contact details are listed there when verified information is available.',
  },
  {
    question: 'Where do the statistics and other details come from?',
    answer:
      'Pages identify their public sources, such as PSA releases, government directories, agency publications, and other official records. Dates and source links are included when available.',
  },
  {
    question: 'How do I report incorrect or outdated information?',
    answer:
      'Open the relevant page and use its correction link when available. Include the page, the detail that needs changing, and a dated public source so the information can be reviewed.',
  },
  {
    question: 'Does BetterLazi represent the Municipality of Lazi?',
    answer:
      'No. BetterLazi is an independent and unofficial civic technology initiative. For official transactions, contact the responsible municipal office using the published office information.',
  },
  {
    question: 'Who developed BetterLazi?',
    answer:
      'BetterLazi was created and is maintained by Jonathan Alvarado as an independent, open-source civic technology project for Lazi, Siquijor. It is not affiliated with, funded by, or endorsed by the municipal government.',
  },
];

export default function FAQs() {
  return (
    <main className="flex-grow">
      <SEO title="Frequently asked questions" />
      <Section>
        <Breadcrumbs />
        <div className="max-w-3xl">
          <h1 className="mt-6 font-display text-4xl font-bold">
            Frequently asked questions
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ed-ink-2">
            Common questions about BetterLazi, its information, and how to use
            the site.
          </p>
        </div>
      </Section>

      <Section tone="tint">
        <div className="mx-auto max-w-3xl divide-y divide-ed-rule border-y border-ed-rule">
          {faqs.map(faq => (
            <details key={faq.question} className="group py-5">
              <summary className="cursor-pointer list-none pr-8 font-display text-xl font-semibold marker:hidden">
                <span className="group-open:text-ed-navy">{faq.question}</span>
                <span className="float-right text-ed-navy" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-ed-ink-2">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Section>
    </main>
  );
}

import SEO from '../components/SEO';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';

export default function Accessibility() {
  return (
    <main className="flex-grow">
      <SEO title="Accessibility" />
      <Section>
        <Breadcrumbs />
        <div className="max-w-3xl">
          <h1 className="mt-6 font-display text-4xl font-bold">
            Accessibility
          </h1>
          <p className="mt-5 text-lg leading-relaxed">
            BetterLazi is working to make public information easier to find and
            use for everyone, including people who use keyboards, screen
            readers, magnification, or other assistive technology.
          </p>

          <h2 className="mt-10 font-display text-2xl font-semibold">
            What we do
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
            <li>Use semantic headings, landmarks, labels, and link text.</li>
            <li>Provide keyboard-accessible navigation and a skip link.</li>
            <li>
              Keep content responsive across phones, tablets, and desktops.
            </li>
            <li>Pair interactive maps with a readable barangay list.</li>
            <li>
              Link to sources and identify information awaiting confirmation.
            </li>
          </ul>

          <h2 className="mt-10 font-display text-2xl font-semibold">
            Known limitations
          </h2>
          <p className="mt-3 leading-relaxed">
            Some linked government records, PDFs, maps, and third-party sites
            are outside BetterLazi’s control and may not provide the same level
            of accessibility. If a page or source is difficult to use, please
            use the repository link in the footer to report the problem or
            suggest an accessible alternative.
          </p>

          <h2 className="mt-10 font-display text-2xl font-semibold">
            Ongoing improvement
          </h2>
          <p className="mt-3 leading-relaxed">
            Accessibility is reviewed as the site changes. Reports that include
            the page address, the task you were trying to complete, and the
            assistive technology or browser involved help us investigate and
            improve the experience.
          </p>
        </div>
      </Section>
    </main>
  );
}

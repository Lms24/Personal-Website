<script lang="ts">
  import { resolve } from '$app/paths';
  import Row from '#lib/components/Row.svelte';
  import Section from '#lib/components/Section.svelte';
  import Seo from '#lib/components/Seo.svelte';
  import SocialLinks from '#lib/components/SocialLinks.svelte';
  import portrait from '#lib/assets/ls.jpg?enhanced&w=400;200;96';
  import { PAGES, SITE_URL } from '#lib/data/site.ts';
  import { talks } from '#lib/data/talks.ts';
  import { writing } from '#lib/data/writing.ts';

  const recentTalks = talks.slice(0, 3);

  // schema.org Person, so search engines can connect the profiles below.
  // `<` is escaped so the JSON can't close the script tag.
  const personJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Lukas Stracke',
    url: SITE_URL,
    image: `${SITE_URL}/og/home.png`,
    jobTitle: 'Software Engineer',
    worksFor: { '@type': 'Organization', name: 'Sentry', url: 'https://sentry.io' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Graz University of Technology' },
    address: { '@type': 'PostalAddress', addressLocality: 'Vienna', addressCountry: 'AT' },
    knowsAbout: ['SDK development', 'Observability', 'Software testing', 'JavaScript', 'Svelte'],
    sameAs: [
      'https://github.com/Lms24',
      'https://bsky.app/profile/stracke.tech',
      'https://www.linkedin.com/in/lukas-stracke/'
    ]
  }).replace(/</g, '\\u003c');
  // Split closing tag so it doesn't end this <script> block
  const personJsonLdTag = `<script type="application/ld+json">${personJsonLd}</` + 'script>';
</script>

<Seo meta={PAGES.home} type="profile" />

<svelte:head>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- static, escaped JSON -->
  {@html personJsonLdTag}
</svelte:head>

<div class="hero">
  <enhanced:img
    class="photo"
    src={portrait}
    alt="Portrait of Lukas Stracke"
    sizes="(max-width: 760px) 96px, 200px"
    fetchpriority="high"
  />
  <div class="intro">
    <h1>Lukas Stracke</h1>
    <p class="bio">
      Software engineer at <a class="link" href="https://sentry.io/welcome/">Sentry</a>, where I
      maintain Sentry's JavaScript SDKs with my team. I build tools for developers and spend most of
      my time on SDK and library development, observability, and testing.
    </p>
    <dl>
      <dt class="label">Currently</dt>
      <dd>SDKs at Sentry</dd>
      <dt class="label">Focus</dt>
      <dd>SDKs &amp; libraries · Observability · Testing</dd>
      <dt class="label">Based in</dt>
      <dd>Vienna, Austria</dd>
      <dt class="label">Background</dt>
      <dd>MSc Computer Science, TU Graz</dd>
      <dt class="label">Elsewhere</dt>
      <dd><SocialLinks /></dd>
    </dl>
  </div>
</div>

<Section label="Experience">
  <Row
    title="Software Engineer"
    meta="Sentry · Vienna"
    aside="2022 – now"
    href="https://sentry.io/welcome/"
  >
    <ul>
      <li>
        Working on <a class="link" href="https://github.com/getsentry/sentry-javascript">
          Sentry's JavaScript SDKs
        </a>, supporting more than 15 frontend and backend frameworks.
      </li>
      <li>Own the Angular and Svelte SDKs.</li>
      <li>Drive projects such as the bundler plugins and the SDK setup wizards.</li>
      <li>Work with the open source community on GitHub, triaging issues and requests.</li>
    </ul>
  </Row>
  <Row
    title="Frontend Developer"
    meta="Prime Software · Graz"
    aside="2020 – 2021"
    href="https://www.prime-software.at/"
  >
    <ul>
      <li>Built and maintained Angular SPAs with a focus on usability and PWA standards.</li>
      <li>Architected a new SPA around extensibility, code splitting and performance.</li>
      <li>Introduced best practices in Angular development, SEO and deployment.</li>
    </ul>
  </Row>
  <Row title="Fullstack Developer" meta="Management Partners · Graz" aside="2016 – 2020">
    <ul>
      <li>Maintained and extended a Java EE application, focusing on usability and performance.</li>
      <li>Improved security, CI/CD, maintenance and code quality in the development process.</li>
      <li>Mentored developers in JavaServer Faces and MS SQL Server.</li>
    </ul>
  </Row>
  <Row title="Research Assistant" meta="TU Graz" aside="2019" href="https://www.tugraz.at">
    <p>
      Built a prototype for code similarity detection using subgraph isomorphism testing of program
      dependence graphs. This became my Bachelor's thesis.
    </p>
  </Row>
</Section>

<Section label="Education">
  <Row title="MSc Computer Science" meta="TU Graz" aside="2020 – 2022">
    <p>
      Software technology major, multimedia systems minor. Thesis on <em>
        Test Suite Reduction with Checked Coverage
      </em>, passed with distinction.
    </p>
  </Row>
  <Row title="BSc Computer Science" meta="TU Graz" aside="2016 – 2020">
    <p>Thesis on <em>Code Similarity Detection using Program Dependence Graphs</em>.</p>
  </Row>
</Section>

<Section label="Recent talks">
  {#each recentTalks as talk (talk.id)}
    <Row
      title={talk.title}
      meta={talk.venue}
      aside={talk.date}
      href={resolve('/talks') + '#' + talk.id}
    />
  {/each}
  <p class="more mono"><a href={resolve('/talks')}>All talks →</a></p>
</Section>

<Section label="Writing">
  {#each writing as post (post.href)}
    <Row title={post.title} meta={post.meta} aside={post.date} href={post.href} />
  {/each}
  <p class="more mono">
    <a href="https://blog.sentry.io/authors/lukas-stracke/" target="_blank" rel="noopener">
      All posts on the Sentry Blog ↗
    </a>
  </p>
</Section>

<Section label="Outside work">
  <p class="plain">
    Music and guitars, aviation and flight simming, sailing, cooking, woodworking, ambulance
    service, data and politics. And yes, I'm a dog person.
  </p>
</Section>

<style>
  .hero {
    display: grid;
    grid-template-columns: var(--rail) minmax(0, 1fr);
    gap: var(--gap);
    padding-block: 64px 48px;
  }
  .photo {
    width: 100%;
    height: auto;
    max-width: var(--rail);
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 4px;
    filter: grayscale(0.15);
  }
  .intro {
    min-width: 0;
  }
  h1 {
    margin: 0 0 18px;
    font-size: 40px;
    line-height: 1.1;
    letter-spacing: -0.02em;
    font-weight: 600;
    text-wrap: balance;
  }
  .bio {
    margin: 0;
    font-size: 17px;
    line-height: 1.65;
    max-width: 60ch;
  }
  dl {
    display: grid;
    grid-template-columns: 120px minmax(0, 1fr);
    align-items: baseline;
    gap: 8px 16px;
    margin: 28px 0 0;
    font-size: 15px;
  }
  dt {
    font-size: 11.5px;
  }
  dd {
    margin: 0;
  }
  .more {
    margin: 12px 0 0;
    font-size: 12.5px;
  }
  .more a {
    color: var(--accent);
  }
  .plain {
    margin: 0;
    color: var(--muted);
    max-width: 62ch;
  }
  @media (max-width: 760px) {
    .hero {
      grid-template-columns: 1fr;
      gap: 24px;
      padding-block: 40px 32px;
    }
    .photo {
      width: 96px;
    }
    h1 {
      font-size: 32px;
    }
    dl {
      grid-template-columns: 1fr;
      gap: 0;
    }
    dd {
      margin-bottom: 12px;
    }
  }
</style>

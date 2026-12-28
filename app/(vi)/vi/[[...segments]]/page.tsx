import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AboutPageView from "../../../components/AboutPageView";
import CareersPageView from "../../../components/CareersPageView";
import ContactPageView from "../../../components/ContactPageView";
import ExpertisePageView from "../../../components/ExpertisePageView";
import HomePageView from "../../../components/HomePageView";
import InsightArticleView from "../../../components/InsightArticleView";
import InsightsPageView from "../../../components/InsightsPageView";
import PeoplePageView from "../../../components/PeoplePageView";
import PersonProfileView from "../../../components/PersonProfileView";
import PlaceholderPage from "../../../components/PlaceholderPage";
import { getArticle, hasLocale } from "../../../content/insights";
import { getVietnameseDictionary, VI_ENABLED, type Dictionary } from "../../../i18n/config";
import { routes, type RouteKey } from "../../../i18n/routes";
import { pageMetadata } from "../../../lib/page-metadata";
import { articleMetadata } from "../../../lib/article-metadata";

type VietnamesePageProps = {
  params: Promise<{ segments?: string[] }>;
};

type MetaKey = keyof Dictionary["meta"];

/** Slug -> the route key and the `meta` entries of its title and description. Placeholder pages have no description. */
const PAGES: Record<string, { route: RouteKey; title: MetaKey; description?: MetaKey; placeholder?: boolean }> = {
  "": { route: "home", title: "homeTitle", description: "homeDescription" },
  about: { route: "about", title: "aboutTitle", description: "aboutDescription" },
  expertise: { route: "expertise", title: "expertiseTitle", description: "expertiseDescription" },
  people: { route: "people", title: "peopleTitle", description: "peopleDescription" },
  insights: { route: "insights", title: "insightsTitle", description: "insightsDescription" },
  careers: { route: "careers", title: "careersTitle", description: "careersDescription" },
  contact: { route: "contact", title: "contactTitle", description: "contactDescription" },
  experience: { route: "experience", title: "experienceTitle", placeholder: true },
  "terms-of-use": { route: "terms", title: "termsTitle", placeholder: true },
  "privacy-policy": { route: "privacy", title: "privacyTitle", placeholder: true },
  "legal-disclaimer": { route: "legalDisclaimer", title: "legalDisclaimerTitle", placeholder: true },
};

export async function generateMetadata({ params }: VietnamesePageProps): Promise<Metadata> {
  if (!VI_ENABLED) return {};
  const { segments = [] } = await params;
  if (segments[0] === "insights" && segments.length === 2) {
    const article = await getArticle(segments[1]);
    return article && hasLocale(article, "vi") ? articleMetadata(article, "vi") : {};
  }
  const dictionary = getVietnameseDictionary();
  if (segments[0] === "people" && segments.length === 2) {
    const member = dictionary.peoplePage.members.find((candidate) => candidate.slug === segments[1]);
    if (!member) return {};
    return pageMetadata({
      title: member.metaTitle,
      description: member.metaDescription,
      path: `${routes.people}/${member.slug}`,
      locale: "vi",
    });
  }
  const page = PAGES[segments.join("/")];
  if (!page) return {};

  // The placeholder pages stay out of the index, as they do in English.
  return pageMetadata({
    title: dictionary.meta[page.title],
    description: page.description ? dictionary.meta[page.description] : undefined,
    path: routes[page.route],
    locale: "vi",
    noindex: page.placeholder,
  });
}

export default async function VietnamesePage({ params }: VietnamesePageProps) {
  if (!VI_ENABLED) notFound();

  const dictionary = getVietnameseDictionary();
  const { segments = [] } = await params;
  const path = segments.join("/");

  if (path === "") return <HomePageView dictionary={dictionary} locale="vi" />;
  if (path === "about") return <AboutPageView dictionary={dictionary} locale="vi" />;
  if (path === "expertise") return <ExpertisePageView dictionary={dictionary} locale="vi" />;
  if (path === "people") return <PeoplePageView dictionary={dictionary} locale="vi" />;
  if (segments[0] === "people" && segments.length === 2) {
    const member = dictionary.peoplePage.members.find((candidate) => candidate.slug === segments[1]);
    if (member) return <PersonProfileView dictionary={dictionary} member={member} locale="vi" />;
    notFound();
  }
  if (path === "insights") return <InsightsPageView dictionary={dictionary} locale="vi" />;
  if (segments[0] === "insights" && segments.length === 2) {
    const article = await getArticle(segments[1]);
    if (article && hasLocale(article, "vi")) return <InsightArticleView dictionary={dictionary} article={article} locale="vi" />;
    notFound();
  }
  if (path === "careers") return <CareersPageView dictionary={dictionary} locale="vi" />;
  if (path === "contact") return <ContactPageView dictionary={dictionary} locale="vi" />;
  if (path === "experience") return <PlaceholderPage dictionary={dictionary} locale="vi" title={dictionary.pages.experience} />;
  if (path === "terms-of-use") return <PlaceholderPage dictionary={dictionary} locale="vi" title={dictionary.pages.terms} />;
  if (path === "privacy-policy") return <PlaceholderPage dictionary={dictionary} locale="vi" title={dictionary.pages.privacy} />;
  if (path === "legal-disclaimer") return <PlaceholderPage dictionary={dictionary} locale="vi" title={dictionary.pages.legalDisclaimer} />;

  notFound();
}

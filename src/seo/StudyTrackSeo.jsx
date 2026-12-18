import React from "react";
import { Helmet } from "react-helmet-async";

const SITE_URL = "https://codernaccotax.co.in";
const OG_IMAGE = `${SITE_URL}/og-courses.png`;

/**
 * Shared dynamic SEO & JSON-LD manager for StudyRoadmap, StudyModuleView, and StudyTopicView.
 */
export default function StudyTrackSeo({
  type = "roadmap",
  roadmapData,
  segmentData = null,
  moduleData = null,
  topicTitle = "",
  topicIndex = 0,
}) {
  if (!roadmapData?.trackTitle) return null;

  const folder = roadmapData.folder || roadmapData.trackId || "study";
  const subject = roadmapData.subject || roadmapData.trackTitle;
  const trackTitle = roadmapData.trackTitle;
  const trackDesc =
    roadmapData.description ||
    `${trackTitle} curriculum, step-by-step tutorials, examples & practice sets by Coder & AccoTax.`;

  let pageTitle = `${trackTitle} | Coding & Computer Education | Coder & AccoTax`;
  let pageDesc = trackDesc;
  let canonical = `${SITE_URL}/${folder}/roadmap`;
  let keywords = `${subject}, ${trackTitle}, coding institute Barrackpore, computer training, Coder & AccoTax`;

  const breadcrumbs = [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: trackTitle, item: `${SITE_URL}/${folder}/roadmap` },
  ];

  if (type === "module" && moduleData) {
    pageTitle = `${moduleData.title} — ${subject} | Coder & AccoTax`;
    pageDesc = moduleData.summary || `${moduleData.title} lessons and exercises under ${trackTitle}.`;
    canonical = `${SITE_URL}/${folder}/module/${moduleData.slug}`;
    keywords = [moduleData.title, subject, ...(moduleData.tags || []), "Coder & AccoTax"].join(", ");
    breadcrumbs.push({
      "@type": "ListItem",
      position: 3,
      name: moduleData.title,
      item: canonical,
    });
  } else if (type === "topic" && moduleData) {
    const cleanTopic = topicTitle || `Lesson ${Number(topicIndex) + 1}`;
    pageTitle = `${cleanTopic} | ${moduleData.title} — ${subject} | Coder & AccoTax`;
    pageDesc = `${cleanTopic} from ${moduleData.title} (${trackTitle}). Interactive explanation, code examples, and practice questions by Coder & AccoTax.`;
    canonical = `${SITE_URL}/${folder}/topic/${moduleData.slug}/${topicIndex}`;
    keywords = [cleanTopic, moduleData.title, subject, ...(moduleData.tags || []), "Coder & AccoTax"].join(", ");
    breadcrumbs.push(
      {
        "@type": "ListItem",
        position: 3,
        name: moduleData.title,
        item: `${SITE_URL}/${folder}/module/${moduleData.slug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: cleanTopic,
        item: canonical,
      }
    );
  }

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": type === "roadmap" ? "Course" : "LearningResource",
      name: pageTitle.split(" | ")[0],
      description: pageDesc,
      url: canonical,
      inLanguage: "en-IN",
      learningResourceType: type === "roadmap" ? "Course Curriculum" : type === "module" ? "Study Module" : "Interactive Lesson",
      educationalLevel: segmentData?.level || moduleData?.level || "Beginner to Advanced",
      provider: {
        "@type": "EducationalOrganization",
        name: "Coder & AccoTax",
        url: `${SITE_URL}/`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs,
    },
  ];

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDesc} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="article" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDesc} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDesc} />
      <meta name="twitter:image" content={OG_IMAGE} />
      <script type="application/ld+json">{JSON.stringify(schemas)}</script>
    </Helmet>
  );
}

/**
 * Content layer. All copy lives as typed data in content/*.ts, so a missing
 * field or a broken cross-reference fails the type check or the build instead
 * of shipping a half-empty page.
 */

import { SERVICES } from '@/content/services';
import { AUDIENCES } from '@/content/audiences';
import { ARTICLES, TOPICS } from '@/content/articles';
import { FAQ_GROUPS } from '@/content/faq';

/* ------------------------------------------------------------------ types */

export type Block =
  | { type: 'p'; text: string; lead?: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'h3'; text: string }
  /** align: per column, 'end' for numbers. Cells may hold [label](href) links. */
  | { type: 'table'; head: string[]; rows: string[][]; align?: ('start' | 'end')[] };

export interface ContentSection {
  heading?: string;
  blocks: Block[];
}

export interface QA {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  /** Short name for cards, menus and breadcrumbs. */
  name: string;
  h1: string;
  seoTitle: string;
  description: string;
  /** One line for the service card. */
  card: string;
  icon: IconName;
  intro: string[];
  forWhom?: string[];
  bring?: string[];
  steps?: string[];
  /** Price lines, already phrased. Omit for services outside the tariff. */
  price?: string[];
  /** A highlighted note, e.g. what the price does not include. */
  note?: { title: string; text: string };
  extra?: ContentSection[];
  faq: QA[];
  articles: string[];
}

export interface Audience {
  slug: string;
  name: string;
  h1: string;
  seoTitle: string;
  description: string;
  card: string;
  icon: IconName;
  intro: string[];
  points: { title: string; text: string }[];
  services: string[];
  articles: string[];
}

export interface Topic {
  slug: string;
  name: string;
  blurb: string;
}

export interface Article {
  topic: string;
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  keyword: string;
  updatedAt: string;
  sections: ContentSection[];
  service: string;
  related: string[];
  /** Visible questions and answers, also emitted as FAQPage structured data. */
  faq?: QA[];
  /** City slugs this guide is written for; listed on those city pages. */
  cities?: string[];
}

export interface FaqGroup {
  id: string;
  title: string;
  items: (QA & { link?: { label: string; href: string } })[];
}

export type IconName =
  | 'signature'
  | 'poa'
  | 'lpa'
  | 'will'
  | 'affidavit'
  | 'copy'
  | 'translate'
  | 'apostille'
  | 'life'
  | 'rings'
  | 'globe'
  | 'hospital'
  | 'building'
  | 'home'
  | 'briefcase'
  | 'clock';

/* ---------------------------------------------------------------- paths */

export const servicePath = (s: Pick<Service, 'slug'>) => `/services/${s.slug}/`;
export const audiencePath = (a: Pick<Audience, 'slug'>) => `/who-we-serve/${a.slug}/`;
export const topicPath = (t: Pick<Topic, 'slug'>) => `/knowledge/${t.slug}/`;
export const articlePath = (a: Pick<Article, 'topic' | 'slug'>) => `/knowledge/${a.topic}/${a.slug}/`;

/* -------------------------------------------------------------- getters */

export const getServices = (): Service[] => SERVICES;
export const getAudiences = (): Audience[] => AUDIENCES;
export const getTopics = (): Topic[] => TOPICS;
export const getArticles = (): Article[] => ARTICLES;
export const getFaqGroups = (): FaqGroup[] => FAQ_GROUPS;

function must<T>(value: T | undefined, what: string): T {
  if (value === undefined) throw new Error(`Unknown ${what}`);
  return value;
}

export const getService = (slug: string): Service =>
  must(SERVICES.find((s) => s.slug === slug), `service "${slug}"`);

export const getArticle = (key: string): Article =>
  must(ARTICLES.find((a) => `${a.topic}/${a.slug}` === key || a.slug === key), `article "${key}"`);

export const getTopic = (slug: string): Topic => must(TOPICS.find((t) => t.slug === slug), `topic "${slug}"`);

export const getArticlesByTopic = (slug: string): Article[] => ARTICLES.filter((a) => a.topic === slug);

/** First paragraph of an article, for cards. */
export function articleExcerpt(article: Article): string {
  for (const section of article.sections) {
    for (const block of section.blocks) {
      if (block.type === 'p') return block.text;
    }
  }
  return article.description;
}

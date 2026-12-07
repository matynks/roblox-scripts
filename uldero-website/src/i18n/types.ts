export type Locale = 'cs' | 'en';

export type ServiceId = 'build' | 'fix' | 'secure' | 'care';

export interface SectionHead {
  /** Two-digit section index shown in the eyebrow, e.g. "02". */
  index: string;
  /** Short section label shown in the eyebrow. */
  label: string;
  title: string;
}

export interface Service {
  id: ServiceId;
  name: string;
  tagline: string;
  text: string;
  points: string[];
  /** Annotation labels used in the technical figure for this service. */
  figure: { caption: string; labels: string[] };
}

export interface Dictionary {
  locale: Locale;
  htmlLang: string;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    services: string;
    approach: string;
    principles: string;
    status: string;
    contact: string;
    menu: string;
    close: string;
    cta: string;
    skip: string;
    language: string;
    primary: string;
  };
  preloader: { label: string };
  hero: {
    status: string;
    title: string;
    lead: string;
    scroll: string;
    mottoLabel: string;
    /** Motto split into display lines. */
    motto: string[];
  };
  intro: SectionHead & {
    statement: string;
    body: string[];
    facts: { label: string; value: string }[];
  };
  services: SectionHead & {
    note: string;
    statusTag: string;
    figureLabel: string;
  } & { items: Service[] };
  marquee: string[];
  process: SectionHead & {
    lead: string;
    steps: { title: string; text: string }[];
  };
  principles: SectionHead & {
    lead: string;
    items: { title: string; text: string }[];
  };
  status: SectionHead & {
    lead: string;
    figures: { value: number; caption: string }[];
    rows: { label: string; value: string }[];
    updated: string;
  };
  contact: SectionHead & {
    lead: string;
    directLabel: string;
    form: {
      name: string;
      email: string;
      topic: string;
      topicOther: string;
      message: string;
      messagePlaceholder: string;
      privacy: string;
      submit: string;
      sending: string;
      success: string;
      successMail: string;
      error: string;
      notConfigured: string;
      required: string;
      invalidEmail: string;
      tooShort: string;
    };
    note: string;
  };
  footer: {
    statusTitle: string;
    statusText: string;
    privacyNoTracking: string;
    privacyAnalytics: string;
    navTitle: string;
    languageTitle: string;
    top: string;
    version: string;
  };
  notFound: {
    title: string;
    text: string;
    back: string;
  };
}

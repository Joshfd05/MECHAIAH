/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_WEB3FORMS_KEY?: string;
  /** Google Analytics 4 measurement ID, for example G-XXXXXXXX. Omit the tag when unset. */
  readonly PUBLIC_GA_ID?: string;
  /** Google Search Console HTML-tag verification value (the content attribute only). */
  readonly PUBLIC_GSC_VERIFICATION?: string;
}

/**
 * Deck-wide branding. Edit these for your deck; the accent COLOR lives in
 * index.css as the `--accent` token (change it in one place there).
 */
export const deckConfig = {
  /** Browser tab title (also set the <title> in index.html). */
  title: 'My Slide Deck',
  /**
   * Persistent footer band shown on every slide. Set `footer` to null to
   * hide the band entirely.
   */
  footer: {
    /** dotted tagline on the left, e.g. ['Work Smarter', 'Save Time'] */
    tagline: ['Built with', 'Slide Deck'] as string[],
    /** brand label on the right, next to the logo mark */
    brand: 'Your Brand',
  } as { tagline: string[]; brand: string } | null,
};

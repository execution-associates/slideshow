import { slides } from './slides';
import { Slide } from './Slide';

/**
 * Bare, animation-free render of a single slide, used only by the PDF
 * generation tooling. Reached via `?export=1&slide=N` (N is 1-based).
 * The stage fills the viewport so a 16:9 viewport screenshot is full-bleed.
 */
export function Export() {
  const params = new URLSearchParams(window.location.search);
  const n = Math.max(1, Math.min(slides.length, Number(params.get('slide') || '1')));
  const data = slides[n - 1];
  return (
    <div className="app app--export">
      <div className="stage">
        <Slide data={data} index={n - 1} frozen />
      </div>
    </div>
  );
}

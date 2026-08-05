import { Deck } from './Deck';
import { Export } from './Export';

export default function App() {
  const isExport = new URLSearchParams(window.location.search).has('export');
  return isExport ? <Export /> : <Deck />;
}

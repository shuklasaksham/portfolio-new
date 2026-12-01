// Build-time renderer: scripts/prerender.mjs calls render() for every page so the
// HTML the server sends already contains the content.
import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export { cases, profile, home, about } from './a3/content';

export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    // Keep each page's content in place. By default React moves large lazy sections into a
    // hidden block that a script reveals later, which shows a blank screen first.
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  );
  return new Response(prelude).text();
}

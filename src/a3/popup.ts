// Case studies (/work/<slug>) and the résumé (/resume) have their own addresses but open
// as popups. Links to them carry the page to keep behind the popup (`bg`); opened directly,
// they sit over the work grid.
import { useLocation, type Location } from 'react-router-dom';
import { getCase } from './content';

export type PopupState = { bg: Location | string; tab?: string };

const trim = (pathname: string) => pathname.replace(/\/+$/, '') || '/';

/** Which popup an address opens, if any. */
export function popupFor(pathname: string) {
  const path = trim(pathname);
  return {
    isResume: path === '/resume',
    openCase: path.startsWith('/work/') ? getCase(path.slice('/work/'.length)) : undefined,
  };
}

export function isPopup(pathname: string) {
  const { isResume, openCase } = popupFor(pathname);
  return isResume || !!openCase;
}

/** Router state for a link that opens a popup. From inside a popup, the same page stays behind. */
export function usePopupState(): PopupState {
  const location = useLocation();
  if (!isPopup(location.pathname)) return { bg: location };
  return { bg: (location.state as PopupState | null)?.bg ?? '/' };
}

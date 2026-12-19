import { interfaceText } from '../i18n/interface-text';
import type { Language } from '../i18n/types';
import type { PortfolioContent } from './schema';

export const toProfileLinkAddress = (url: string) => {
  const { host, pathname, search, hash } = new URL(url);
  const path = search || hash ? pathname : pathname.replace(/\/$/u, '');
  return `${host.replace(/^www\./u, '')}${path}${search}${hash}`;
};

export const createProfileLinks = (language: Language, profileLinks: PortfolioContent['profileLinks']) =>
  profileLinks.map(({ id, name, url }) => ({
    id,
    url,
    accessibleName: interfaceText[language].profileLinkLabel({ profileLink: name }),
    printedAddress: toProfileLinkAddress(url),
  }));

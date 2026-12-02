export const github = 'https://github.com/macro88/ostrilo';

export const releaseHistory = [
  {
    version: '0.11.0',
    date: '2026-12-01',
    summary:
      'Choose read and write relays for each identity, upload a profile picture or banner, and unlock with a passkey in Chrome after an auto-lock.',
  },
  {
    version: '0.10.0',
    date: '2026-11-03',
    summary:
      'Create an identity with Quick start and back up any key from Settings. Auto-lock now respects your timeout, and your identity reappears after unlock.',
  },
  {
    version: '0.9.0',
    date: '2026-10-07',
    summary:
      'Sign in to Nostr websites, review signing requests, and decide which events a site can sign with your key.',
  },
];

export const release = {
  version: releaseHistory[0].version,
  storeVersion: '0.10.0',
  reviewed: '1 December 2026',
  chromeStoreUrl:
    'https://chromewebstore.google.com/detail/ostrilo/nhodljdjlljpapclgcjmhajpgodanchk',
};

export const releaseUrl = (version: string) => `${github}/releases/tag/v${version}`;
export const source = (path: string) => `${github}/blob/v${release.version}/${path}`;
export const page = (path = '') => `${import.meta.env.BASE_URL}${path}`;

export const navigation = [
  { label: 'Product', path: '' },
  { label: 'Security', path: 'security/' },
  { label: 'Roadmap', path: 'roadmap/' },
  { label: 'Developers', path: 'developers/' },
];

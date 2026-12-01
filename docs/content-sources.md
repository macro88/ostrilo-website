# Content and release sources

Product source reviewed on 1 December 2026 at the [0.11.0 tag](https://github.com/macro88/ostrilo/tree/v0.11.0), commit `ab8b30b330198388f92d3711a26e5c9d8b1970e1`.
The website is an independent repository. It does not read private extension
files or fetch product metadata at build time. Refresh the release metadata in
`src/data/site.ts` together with content when the extension changes.

The site uses `ostrilo.com` and lives at `macro88/ostrilo-website`. The public
roadmap follows the extension's
`docs/roadmap.md`. The site is promotional: lead with useful capabilities,
keep unfinished work on the roadmap, and avoid repeating readiness caveats.

GitHub published [0.11.0 on 1 December](https://github.com/macro88/ostrilo/releases/tag/v0.11.0), [0.10.0 on 3 November](https://github.com/macro88/ostrilo/releases/tag/v0.10.0) and [0.9.0 on 7 October 2026](https://github.com/macro88/ostrilo/releases/tag/v0.9.0). The [Chrome Web Store listing](https://chromewebstore.google.com/detail/ostrilo/nhodljdjlljpapclgcjmhajpgodanchk) showed 0.10.0 on 1 December. The tag matched extension main when checked. Show a next-build preview only when a user-visible change has merged since the latest stable tag.

## Claims and provenance

| Subject                                  | Source in the extension repository                          |
| ---------------------------------------- | ----------------------------------------------------------- |
| Current version and first use            | `package.json`, `README.md`, `CHANGELOG.md`                 |
| Signing interface                        | `src/extension/injected.ts`                                 |
| Protected kinds and trust policy         | `src/domain/policy/trust-definitions.ts`                    |
| Vault encryption and migration           | `docs/vault-storage-format.md`                              |
| Encrypted first-key backup               | `docs/key-backup.md`, `README.md`                           |
| Password changes and settings locality   | `docs/roadmap.md`, `CHANGELOG.md`                           |
| Network, images, sync, and local records | `PRIVACY.md`, v0.11.0                                       |
| Reporting vulnerabilities                | `SECURITY.md`                                               |
| Built / next / later roadmap             | `docs/roadmap.md` status reconciliation and foundation gaps |
| Testing and CI claims                    | `docs/TESTING.md`, `docs/ci-verification.md`                |

The [tagged privacy policy](https://github.com/macro88/ostrilo/blob/v0.11.0/PRIVACY.md) describes per-key relay publication, the creation opt-out, uploads to a confirmed host, and passkey credential syncing. The [0.10.0 policy](https://github.com/macro88/ostrilo/blob/v0.10.0/PRIVACY.md) covers the version currently in the store.

The extension README dropped its independent-review row on 9 October 2026
(`fe504b9`), so the site no longer lists that review on the roadmap. Restore
it only if the extension documents it again.

Remembered signing rules, high trust, and session grants are not yet tied to a
key (SEC-028 in `docs/roadmap.md`). Public-key consent is. Keep site copy from
describing signing permissions as per-key until the roadmap row is done.

## External primary references

- [NIP-07](https://github.com/nostr-protocol/nips/blob/master/07.md), checked for the browser-provider contract.
- [NIP-05](https://github.com/nostr-protocol/nips/blob/master/05.md), checked for the public name-to-key response format.
- [Astro on GitHub Pages](https://docs.astro.build/en/guides/deploy/github/), checked for static deployment and base paths.
- [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), checked for artifact and deployment permissions.
- [GitHub privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), linked for the hosting provider's data handling.

## Assets and writing review

The original mascot and populated light/dark screenshots were copied from the
extension source, preserved as source images, and optimized by Astro at build
time. The two home captures were refreshed on 4 November 2026 from
`docs/design-review/screenshots/23-popup-home-populated.png` and its `dark/`
counterpart, which now show the header's own picture. The social image was copied from `docs/brand/github-social-preview.png`.
No stock images, regenerated mascot, or external image URLs are used.

The supplied Atlas design handoff is a reference, not a production dependency.
Its layout and copy suggestions informed the review. Product claims and the
final promotional content were researched against the extension source.

The blog-voice-editor review checked factual integrity, attribution, specificity,
flow, clarity, reader value, and prose patterns. No testimonials, audit badge,
user counts, delivery dates, or unsupported compatibility claims were invented.
The product copy explains signing control and identity management, while the
roadmap labels future work. Security and privacy pages link technical detail.
The rendered website was reviewed and accepted before publication setup.

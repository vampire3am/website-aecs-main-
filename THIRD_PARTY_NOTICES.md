# Third-party assets

- Globe boundaries and land-dot mask are derived from Natural Earth's public-domain 1:110m country geometry: https://www.naturalearthdata.com/about/terms-of-use/ . Source: https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_admin_0_countries.geojson . `scripts/prepare-globe.mjs` generates the committed geometry; no remote map service is used at runtime.
- Urbanist is self-hosted through the Fontsource package and distributed under the SIL Open Font License. The font license is included in `licenses/Urbanist-OFL.txt`.
- Architecture is authored procedural Three.js geometry. It does not reproduce university campuses or any reference site's proprietary assets.
- Dependency licenses remain with their respective packages.

## AECS source assets supplied for this upgrade
Original logo, leadership photographs and Pearson recognition photographs were retrieved from the user-provided https://aecs-public.vercel.app/ and its /about page, under /assets/. Local copies preserve the original artwork. The three review excerpts in src/content/students.ts are attributed to that source; no reviewer portraits or overseas outcomes were inferred. Original source filenames are retained in public/brand/.
3D signage uses the Urbanist variable TTF from https://github.com/google/fonts/tree/main/ofl/urbanist, under the same SIL Open Font License in licenses/Urbanist-OFL.txt.

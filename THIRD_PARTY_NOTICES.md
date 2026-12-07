# Third-party assets

- Globe boundaries and land-dot mask are derived from Natural Earth's public-domain 1:110m country geometry: https://www.naturalearthdata.com/about/terms-of-use/ . Source: https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_admin_0_countries.geojson . `scripts/prepare-globe.mjs` generates the committed geometry; no remote map service is used at runtime.
- Urbanist is self-hosted through the Fontsource package and distributed under the SIL Open Font License. The font license is included in `licenses/Urbanist-OFL.txt`.
- Architecture is authored procedural Three.js geometry. It does not reproduce university campuses or any reference site's proprietary assets.
- Dependency licenses remain with their respective packages.

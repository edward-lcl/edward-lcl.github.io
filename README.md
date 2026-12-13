# Edward Lue Chee Lip

Personal website and research notebook. Astro builds static HTML, native CSS and self-hosted Newsreader and JetBrains Mono fonts. The publication index, CV, project pages and notes draw from typed records in `src/data/`.

See [UPDATE.md](UPDATE.md) for quarterly edits and the optional resume PDF.

## Development

Use Node 22.23.4 or newer.

- `npm install` installs dependencies.
- `npm run dev` starts Astro’s development server.
- `npm run check` runs the privacy scan, Astro typecheck, build, internal link check and rendered content checks.
- `npm run check:visual -- screenshots` runs headless Chrome against the built files. It checks keyboard navigation, filtering, theme persistence, reduced motion, mobile overflow and automated accessibility rules. Screenshots stay local.

GitHub Actions runs the checks on pushes and pull requests. The Pages workflow deploys from `main` to [edward-lcl.github.io](https://edward-lcl.github.io).

## License

All content © Edward 2026. Code is open for reference and learning.

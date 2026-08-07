# Contributing

Contributions are welcome. Use the generator only for systems you own or are explicitly authorized to test.

## Development

1. Install a supported Node.js release (20.19+ or 22.12+).
2. Run `npm ci`.
3. Run `npm run dev` for local development.
4. Run `npm run check` before opening a pull request.

When adding or changing a tool option, verify the flag against the tool's current official help, add a regression test, and keep option IDs unique.

## Pull requests

- Explain the user-visible behavior being changed.
- Include tests for command-generation or validation changes.
- Do not include credentials, real targets, customer data, or unauthorized findings.
- Keep generated commands safe for POSIX shells; structured values must pass through `shellQuote`.

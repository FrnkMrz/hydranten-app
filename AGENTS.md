# Repository contribution workflow

- Make repository changes on a feature branch; do not commit directly to `main`.
- Add or update regression tests when behavior changes, and run the relevant tests and repository checks before opening a pull request.
- Keep user and developer documentation current when behavior, setup, or workflows change.
- Push a reviewable branch and open a pull request for the user to approve and merge. Do not merge pull requests unless the user explicitly asks.
- For releases, use Semantic Versioning and synchronize the version in `package.json`, `package-lock.json`, `src/version.js`, `src/constants.js`, and the README release heading/status.
- Create an annotated Git tag named `vMAJOR.MINOR.PATCH` only for a release commit after its pull request is merged and required CI checks pass. Do not tag ordinary feature merges or move an existing release tag.

## Code Review Rules

### Privacy and device data
- Treat exact GPS/compass positions, original camera images, image metadata, and OAuth/GitHub tokens as sensitive. Flag new logging, persistence, or transfers that cross documented destinations or purposes. Safe path: photo coordinates are sent to the chosen GitHub repository only after explicit user consent; nearby-photo reads request fixed cells and must not send the exact query position.
- When a change adds a network host or changes collected or stored data, require the Content Security Policy and privacy/help documentation to describe it.

### External writes and retries
- Keep OpenStreetMap writes, photo pull-request submissions, and photo publication as distinct user actions with separate success/error states. Require explicit consent for each write.
- A retry must be safe after an ambiguous network result. Keep queued photos until GitHub confirms the corresponding submission, and never expose access tokens in URLs or logs.

### Mobile capture lifecycle
- Preserve camera and GPS cleanup across cancel, navigation, and error paths. Raw camera images should remain transient through editing; regression tests should cover capture eligibility and failed/retried submissions.

# Inspecta Upgrade TODO

## Approved Plan Steps

### Phase 1: Playwright Test Instrumentation
- [x] Update playwright.config.ts for custom screenshot paths and results dir
- [x] Instrument example test file: tests/Sample.spec.js (add try/catch wrappers, results collection, JSON write)
- [ ] Search and update ALL other test files (tests/*.spec.js, e2e/*.spec.js) with same pattern

### Phase 2: Backend Enhancements
- [ ] Edit backend/app.js: Add fs/path requires, /api/results endpoint, static /screenshots serve, rename to Inspecta

### Phase 3: Frontend Results Display
- [ ] Edit dashboard/src/App.js: Add results state/useEffect/table with colors/thumbnails, rename title

### Phase 4: Project Rename & Docs
- [ ] Update README.md: QA360 → Inspecta, add run instructions
- [ ] Minor: Rename strings in other files if needed (e.g., package.json descriptions?)

### Phase 5: Testing & Deployment
- [ ] Test: npx playwright test → check test-results/results.json & screenshots/
- [ ] Test backend: curl /api/results → JSON output
- [ ] Test frontend: npm start dashboard → see table on load/refresh
- [ ] Update deployment configs if needed (railway.toml, fly.toml)
- [ ] attempt_completion

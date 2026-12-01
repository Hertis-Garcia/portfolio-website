# Feature Playbook Checklist

- [x] 1. Trace the affected subsystem.
- [x] 2. `architect` for the shape.
- [x] 3. Write the throughput checkpoint as four todo items:
  - [x] Blocking first steps. Read affected components and verify baseline Vite build before delegating implementation.
  - [x] Independent workstreams. n/a: four coupled files (`portfolio.js`, `Overview.jsx`, `global.css`, `App.jsx`) share layout class names and logo prop schema, so one owner avoids split contracts.
  - [x] Shared mutable state. Isolated to a dedicated `share` workspace for the implementation delegate while the main checkout stays clean.
  - [x] Smallest safe decomposition. One implementation subagent owns the coordinated `Overview` layout, logo data shape, CSS grid/divider rules, and `App.jsx` wide wrapper.
- [x] 4. Delegate code-writing to a subagent using your configured feature model (default in poteto-mode's Models section) with a specific scope.
- [x] 5. Verify on the matching surface.
- [ ] 6. Rebase into small, ordered commits. Stack follow-ups. skip: left uncommitted in the working tree so you can review `git diff` and wire `public/DLSU-Dasmariñas_Seal.png` before committing.
- [ ] 7. If the design is contested, `interrogate` before shipping. skip: single-section layout and styling update with clear requirements.
- [ ] 8. Run **Opening a PR**. skip: local workspace change only, no remote push or PR requested.

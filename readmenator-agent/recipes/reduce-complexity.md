# Recipe: Reduce File Complexity

Target hotspot: `web/src/lib/private-fetch.js`
(complexity 0.3, centrality 1.0)

1. Read dependents: `grep -n 'web/src/lib/private-fetch.js' readmenator-agent/ARCHITECTURE*.md`
2. Extract functions/classes into new files in the same subsystem
3. Update imports
4. Regenerate: `readmenator .`

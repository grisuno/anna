# Recipe: Reduce File Complexity

Target hotspot: `gateway/src/index.ts`
(complexity 0.0, centrality 1.0)

1. Read dependents: `grep -n 'gateway/src/index.ts' readmenator-agent/ARCHITECTURE*.md`
2. Extract functions/classes into new files in the same subsystem
3. Update imports
4. Regenerate: `readmenator .`

# Release checklist

- [ ] Review every changed file, independently verify term source references or explicitly mark unresolved sources.
- [ ] Run existing library, CLI, action and negative-input tests using supported Node versions.
- [ ] Confirm local library and action do not transmit inspected text.
- [ ] Review false positives, context hints, score behavior, limits and backwards compatibility.
- [ ] Validate action against an actual synthetic consuming workflow.
- [ ] Verify source data rights and attribution; do not include commercial or client material.
- [ ] Ensure README instructions work from a clean checkout; document supported runtime.
- [ ] Update CHANGELOG, package version and any termbase version details.
- [ ] Tag reviewed commit; publish release notes and verify archive contents.
- [ ] Record actual usage evidence separately from goals; do not infer downloads or user counts.

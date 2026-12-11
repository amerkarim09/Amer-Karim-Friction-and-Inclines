# Amer Karim - Friction and Inclines

The friction chapter of the Thanawiya mechanics course as a working page: the normal force on level ground
and on a slope, the component of the weight that pulls a body down the slope, the friction force, whether
the body actually slides, the acceleration once it does, the push needed to keep it moving up the slope,
the angle at which sliding starts, and the distance a sliding body covers before it stops.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **Forces on a slope**: `N = m g cos A`, the pull down the slope `m g sin A`, and the friction
  `mu N`, all shown next to each other so the two components are never confused.
- **Does it slide?** The pull down the slope against the maximum static friction, answered yes or no.
- **Acceleration** with kinetic friction, the net force and the push needed for a steady climb.
- **The angle of repose** `tan A = mu` and the **stopping distance** `v^2 / (2 mu g)`, with the doubling
  of the speed giving four times the distance.
- Refusals: a zero mass, a slope angle outside 0 to 90 degrees, a coefficient of friction outside 0 to 2,
  and a zero coefficient where stopping depends on it all raise a clear message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/friction.test.mjs` - the suite.

## License

MIT, Amer Karim.
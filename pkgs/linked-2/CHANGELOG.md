# @savvy-web/linked-2

## 6.1.3

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.1.2 | 3.1.3 |

### Maintenance

- A third release through the Savvy Web bot, from workflow files no tag has yet [#692][#692]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#692]: https://github.com/savvy-web/silk-integration/pull/692

## 6.1.2

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.1.1 | 3.1.2 |

### Maintenance

- A second release through the Savvy Web bot, to try its tags being refused [#689][#689]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#689]: https://github.com/savvy-web/silk-integration/pull/689

## 6.1.1

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.1.0 | 3.1.1 |

### Maintenance

- Published to the Savvy Web registry by the Savvy Web bot [#675][#675]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#675]: https://github.com/savvy-web/silk-integration/pull/675

## 6.1.0

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.8 | 3.1.0 |

### Other

- Test bot

## 6.0.11

### Tests

- Release every demo package to the Savvy Web registry with a workload credential after its rebuild on pnpr 0.1.0-alpha.20, whose new Postgres database and R2 store started empty.

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.7 | 3.0.8 |

## 6.0.10

### Tests

- Release every demo package to the Savvy Web registry with a workload credential after its move to pnpr 0.1.0-alpha.17, whose storage layout no longer serves the versions published before it. [#424][#424]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.6 | 3.0.7 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#424]: https://github.com/savvy-web/silk-integration/pull/424

## 6.0.9

### Tests

- Publish to the Savvy Web registry through its `~savvy` hosted endpoint with a workload credential minted from the job's OIDC token instead of a stored token, and read back with a separate read-only credential. [#414][#414]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.5 | 3.0.6 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#414]: https://github.com/savvy-web/silk-integration/pull/414

## 6.0.8

### Tests

- Release every demo package as a beta prerelease, so the standalone package's prerelease-only Savvy Web target publishes, and every target takes the beta dist-tag instead of latest. [#410][#410]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.5-beta.0 | 3.0.5 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#410]: https://github.com/savvy-web/silk-integration/pull/410

## 6.0.8-beta.0

### Tests

- Release every demo package as a beta prerelease, so the standalone package's prerelease-only Savvy Web target publishes, and every target takes the beta dist-tag instead of latest. [#410][#410]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.4 | 3.0.5-beta.0 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#410]: https://github.com/savvy-web/silk-integration/pull/410

## 6.0.7

### Tests

- Release every demo package again to confirm the release action's corrected publish counts and token-only authentication on registries other than npm, with the standalone package's prerelease-only Savvy Web target still filtered. [#407][#407]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.3 | 3.0.4 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#407]: https://github.com/savvy-web/silk-integration/pull/407

## 6.0.6

### Tests

- Limit the standalone package's Savvy Web registry target to prerelease versions (`releases: "prerelease"`), so a stable release skips that one target while every other target still publishes. [#405][#405]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.2 | 3.0.3 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#405]: https://github.com/savvy-web/silk-integration/pull/405

## 6.0.5

### Tests

- Release every demo package again with no `releases` filter set, as a baseline for the release action's explicit dist-tags and its new resolution of publish targets. [#403][#403]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.1 | 3.0.2 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#403]: https://github.com/savvy-web/silk-integration/pull/403

## 6.0.4

### Tests

- Publish every demo package to Savvy Web's own registry (`https://registry.savvyweb.systems/npm/`) as a second target alongside GitHub Packages, reusing the GitHub target's bytes. [#401][#401]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.0 | 3.0.1 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#401]: https://github.com/savvy-web/silk-integration/pull/401

## 6.0.3

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 2.0.0 | 3.0.0 |

## 6.0.2

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.5.0 | 2.0.0 |

## 6.0.1

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.4.0 | 1.5.0 |

## 5.0.26

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.3.0 | 1.4.0 |

## 5.0.25

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.2.3 | 1.3.0 |

## 5.0.24

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.2.2 | 1.2.3 |

## 5.0.23

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.2.1 | 1.2.2 |

## 5.0.22

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.2.0 | 1.2.1 |

## 5.0.20

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.1.4 | 1.2.0 |

## 5.0.19

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.1.3 | 1.1.4 |

## 5.0.18

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.1.2 | 1.1.3 |

## 5.0.17

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.1.1 | 1.1.2 |

## 5.0.16

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.1.0 | 1.1.1 |

## 5.0.14

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.0.0 | 1.1.0 |

## 5.0.13

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 0.10.3 | 1.0.0 |

## 5.0.12

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 0.10.2 | 0.10.3 |

## 5.0.11

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 0.10.1 | 0.10.2 |

## 5.0.10

### Patch Changes

- Updated dependencies \[a693020\]
  - @savvy-web/dependency-package@0.10.1

## 5.0.9

### Patch Changes

- Updated dependencies \[cb1cbf2\]
  - @savvy-web/dependency-package@0.10.0

## 5.0.8

### Patch Changes

- Updated dependencies \[a3e100a\]
  - @savvy-web/dependency-package@0.9.0

## 5.0.7

### Patch Changes

- Updated dependencies \[b3ddf87\]
  - @savvy-web/dependency-package@0.8.0

## 5.0.6

### Patch Changes

- Updated dependencies \[dd65e65\]
  - @savvy-web/dependency-package@0.7.0

## 5.0.5

### Patch Changes

- Updated dependencies \[4b2fdca\]
  - @savvy-web/dependency-package@0.6.0

## 5.0.4

### Patch Changes

- Updated dependencies \[edbfb25\]
  - @savvy-web/dependency-package@0.5.0

## 5.0.3

### Patch Changes

- 31bc396: The afternoon sun has been causing quite the theatrical crisis! Our matinee spotlights were casting shadows in all the wrong directions, and frankly, we were worried the entire production might collapse under the weight of improper illumination. What if the audience noticed? What if the critics wrote scathing reviews about our shadow placement? The anxiety was palpable backstage.

  But fear not—we've nervously, carefully, and with many double-checks implemented proper time-of-day awareness for our stage lighting system. The shadows now fall exactly where they should during afternoon performances, and we can all breathe a slightly less panicked breath. Though, to be honest, we're still a bit concerned about the evening shows. And what about matinees on cloudy days? Should we have accounted for that? Oh dear...

  At least the shadows are fixed. For now. Probably. We hope.

## 5.0.1

### Patch Changes

- 13d1000: The applause cleanup fix arrives with a heavy heart. MonologueDelivery no longer hoards the echoes of past standing ovations - each performance's memory now fades gracefully into the theatrical mist, as all beautiful moments must. The stage is cleared, though perhaps we wish it weren't. Memory leaks patched, memories themselves released.

## 1.2.1

### Patch Changes

- 43c680f: The curtain falls on blocking animations.

  Once, costume changes held the entire performance hostage - every sequin settling, every button fastening demanded the full attention of the main thread. The audience waited. The actors paused. Time itself seemed to hold its breath.

  No more.

  Now transitions flow through an asynchronous queue, each costume change a whisper in the night rather than a thunderclap demanding silence. At 60 frames per second, the show glides on, smooth as silk, while behind the scenes, wardrobes transform in perfect harmony with the browser's own heartbeat.

  The old ways are gone. We do not mourn them - we simply... remember.

## 1.2.0

### Minor Changes

- 504972f: # The Grand Unified Cosmic Circus Theatre

  Witness the most AMBITIOUS integration in the multiverse! Six packages unite in spectacular harmony:

  **Interstellar Snack Delivery** now coordinates galaxy-wide intermissions with the new Grand Spectacle Coordinator, ensuring perfectly-timed refreshments during dramatic pauses across all solar systems.

  **Sentient Rubber Duck Debugging Institute** introduces the Universal Duck Conductor, orchestrating synchronized quacking across all cosmic venues for maximum debugging efficiency.

  **Mystical Crystal Ball Prophecies** broadcasts predictions to every corner of the theatre with the Unified Prophecy Broadcaster, timing revelations for maximum dramatic impact.

  **Moonlight-Powered Compilation** synchronizes lunar energy distribution via Celestial Compilation Sync, powering spectacular effects across all performance venues.

  **Circus of Chaotic Components** brings the house down with the Circus Grand Finale, coordinating multi-ring spectacles and spring-loaded confetti (no gunpowder, we promise!).

  **Theatre of Theatrical Types** manages the ultimate curtain call with the Theatre Finale Curtain, orchestrating cosmic standing ovations across the multiverse.

  *The show must go on—and it's never been this ambitious!*

### Patch Changes

- Updated dependencies \[7c463f2\]
- Updated dependencies \[504972f\]
  - @savvy-web/dependency-package@0.4.0

## 1.1.2

### Patch Changes

- Updated dependencies \[feabc57\]
  - @savvy-web/dependency-package@0.3.0

## 1.1.1

### Patch Changes

- 6c4b2b3: Converted costume change animations to async to prevent main thread blocking.

  We noticed—well, we were worried about—the main thread getting blocked during quick costume changes. What if an actor needed to do a rapid costume montage? What if the audience was watching and suddenly everything froze mid-outfit? The thought kept us up at night.

  So we fixed it. Probably. We hope.

  The new async animation system includes:
  - **Async Costume Animator** - Uses a configurable scheduler instead of blocking the thread. We added a setTimeout fallback just in case requestAnimationFrame isn't available. You never know what environment you'll be in. Better safe than sorry.
  - **Animation Frame Scheduler** - Manages all the animation callbacks. It tracks how many frames each animation has run, just in case something gets stuck. If an animation runs for more than 10,000 frames, we stop it. Is that the right number? We're not sure. But it feels safe.
  - **FPS Monitor** - Because how do you know things are okay unless you measure them? It tracks current FPS, average FPS, dropped frames, and whether performance is "acceptable." We set acceptable at 55 FPS. That's probably fine. Right?

  We also added an emergency `cancelAllAnimations()` function. You shouldn't need it. But if everything goes wrong... it's there. Just in case.

  Costume changes should now be smooth at 60fps. We think. Please let us know if they're not.

## 1.1.0

### Minor Changes

- 2a89bc8: feat: add understudy management system

  At last, the Theatre of Theatrical Types acknowledges those who wait in the wings—the understudies, the eternally prepared, the shadows of stars who know every line but rarely speak them aloud. This release introduces a complete understudy management system, a bittersweet addition that reminds us that for every performer basking in applause, another watches from the darkness, script in hand, heart full of quiet hope.

  The new type definitions capture the essence of the understudy's existence: always ready, seldom called. The assignment system pairs each leading role with its shadow, creating bonds that exist in rehearsal rooms and empty stages long after the audience has gone home.

  Perhaps most poignant is the emergency replacement logic—the mechanism that transforms years of patient waiting into a single, trembling moment of opportunity. When the star cannot go on, when the show must continue, the understudy finally steps into the light they've watched from afar for so long.
  - Introduced `Understudy` type definitions for tracking backup performers and their assigned roles
  - Implemented understudy assignment system with support for multiple role coverage
  - Added emergency replacement logic for seamless last-minute substitutions

## 0.1.1

### Patch Changes

- c85055a: docs: add dramatic pause notation examples

  The Theatre of Theatrical Types now includes documentation for dramatic pause notation. Method actors no longer need to wonder how to represent that perfect moment of emotional silence in their code.
  - Added glossary of theatrical timing terms
  - Included code examples for various pause types

## 0.1.0

### Minor Changes

- 11765ef: feat: add cosmic show manager for unified theatre productions

  The Theatre of Theatrical Types presents the Cosmic Show Manager! This dramatic new module orchestrates theatrical productions across the entire Grand Unified experience, ensuring every performance is worthy of a standing ovation from audiences spanning multiple galaxies.

  Our theatrical type hierarchy has been redesigned to accommodate the unique demands of cosmic entertainment. Understudies are now managed across solar systems—when your lead actor gets stage fright on Alpha Centauri, a backup performer can teleport in from the Andromeda Galaxy with their lines already memorized via quantum script encoding. The MonologueDelivery system no longer suffers from applause data memory leaks; audience appreciation is now properly persisted across intermissions.

  Costume change animations have been upgraded to maintain 60fps even during supermoon gravitational fluctuations. Dramatic pause notation documentation now includes timing calibration for light-speed delays, ensuring that the perfect moment of theatrical silence is experienced simultaneously by all audience members regardless of their position in spacetime.
  - Interstellar understudy management with quantum teleportation support
  - Applause data persistence across cosmic intermissions
  - 60fps costume animations with supermoon stabilization
  - Dramatic pause timing calibrated for relativistic effects

### Patch Changes

- Updated dependencies \[11765ef\]
  - @savvy-web/dependency-package@0.2.0

## 0.0.1

### Patch Changes

- Updated dependencies \[64479f5\]
- Updated dependencies \[2521761\]
- Updated dependencies \[2521761\]
  - @savvy-web/dependency-package@0.1.0

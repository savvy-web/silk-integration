# @savvy-web/standalone-package

## 0.11.3

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.1.2 | 3.1.3 |

### Maintenance

- A third release through the Savvy Web bot, from workflow files no tag has yet [#692][#692]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#692]: https://github.com/savvy-web/silk-integration/pull/692

## 0.11.2

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.1.1 | 3.1.2 |

### Maintenance

- A second release through the Savvy Web bot, to try its tags being refused [#689][#689]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#689]: https://github.com/savvy-web/silk-integration/pull/689

## 0.11.1

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.1.0 | 3.1.1 |

### Maintenance

- Published to the Savvy Web registry by the Savvy Web bot [#675][#675]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#675]: https://github.com/savvy-web/silk-integration/pull/675

## 0.11.0

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.8 | 3.1.0 |

### Other

- Test bot

## 0.10.24

### Tests

- Release every demo package to the Savvy Web registry with a workload credential after its rebuild on pnpr 0.1.0-alpha.20, whose new Postgres database and R2 store started empty.

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.7 | 3.0.8 |

## 0.10.23

### Tests

- Release every demo package to the Savvy Web registry with a workload credential after its move to pnpr 0.1.0-alpha.17, whose storage layout no longer serves the versions published before it. [#424][#424]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.6 | 3.0.7 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#424]: https://github.com/savvy-web/silk-integration/pull/424

## 0.10.22

### Tests

- Publish to the Savvy Web registry through its `~savvy` hosted endpoint with a workload credential minted from the job's OIDC token instead of a stored token, and read back with a separate read-only credential. [#414][#414]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.5 | 3.0.6 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#414]: https://github.com/savvy-web/silk-integration/pull/414

## 0.10.21

### Tests

- Release every demo package as a beta prerelease, so the standalone package's prerelease-only Savvy Web target publishes, and every target takes the beta dist-tag instead of latest. [#410][#410]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.5-beta.0 | 3.0.5 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#410]: https://github.com/savvy-web/silk-integration/pull/410

## 0.10.21-beta.0

### Tests

- Release every demo package as a beta prerelease, so the standalone package's prerelease-only Savvy Web target publishes, and every target takes the beta dist-tag instead of latest. [#410][#410]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.4 | 3.0.5-beta.0 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#410]: https://github.com/savvy-web/silk-integration/pull/410

## 0.10.20

### Tests

- Release every demo package again to confirm the release action's corrected publish counts and token-only authentication on registries other than npm, with the standalone package's prerelease-only Savvy Web target still filtered. [#407][#407]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.3 | 3.0.4 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#407]: https://github.com/savvy-web/silk-integration/pull/407

## 0.10.19

### Tests

- Limit the standalone package's Savvy Web registry target to prerelease versions (`releases: "prerelease"`), so a stable release skips that one target while every other target still publishes. [#405][#405]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.2 | 3.0.3 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#405]: https://github.com/savvy-web/silk-integration/pull/405

## 0.10.18

### Tests

- Release every demo package again with no `releases` filter set, as a baseline for the release action's explicit dist-tags and its new resolution of publish targets. [#403][#403]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.1 | 3.0.2 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#403]: https://github.com/savvy-web/silk-integration/pull/403

## 0.10.17

### Tests

- Publish every demo package to Savvy Web's own registry (`https://registry.savvyweb.systems/npm/`) as a second target alongside GitHub Packages, reusing the GitHub target's bytes. [#401][#401]

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 3.0.0 | 3.0.1 |

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#401]: https://github.com/savvy-web/silk-integration/pull/401

## 0.10.16

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 2.0.0 | 3.0.0 |

## 0.10.15

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.5.0 | 2.0.0 |

## 0.10.14

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.4.0 | 1.5.0 |

## 0.10.13

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.3.0 | 1.4.0 |

## 0.10.12

### Bug Fixes

- Verify that the release pull request description is managed across runs and that a linked issue
  picks up its closing reference.

### Patch Changes

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 0.10.11

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.2.3 | 1.3.0 |

## 0.10.10

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.2.2 | 1.2.3 |

## 0.10.9

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.2.1 | 1.2.2 |

## 0.10.8

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.2.0 | 1.2.1 |

## 0.10.7

### Dependencies

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.1.4 | 1.2.0 |

## 0.10.6

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.1.3 | 1.1.4 |

## 0.10.5

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.1.2 | 1.1.3 |

## 0.10.4

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.1.1 | 1.1.2 |

## 0.10.3

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.1.0 | 1.1.1 |

## 0.10.2

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 1.0.0 | 1.1.0 |

## 0.10.1

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 0.10.3 | 1.0.0 |

## 0.10.0

### Other

- [`e136f2e`](https://github.com/savvy-web/silk-runtime-action/commit/e136f2e2d06f54685adc278946ff9f3bd7543766) Testing flow

## 0.9.6

### Other

- [`ab04f48`](https://github.com/savvy-web/silk-runtime-action/commit/ab04f488ebaf54d6379c5626a86ddb18dce16bbe) This is a test

## 0.9.5

### Patch Changes

| Dependency | Type | Action | From | To |
| --- | --- | --- | --- | --- |
| @savvy-web/dependency-package | dependency | updated | 0.10.2 | 0.10.3 |

## 0.9.4

### Other

- [`d8fec5c`](https://github.com/savvy-web/silk-runtime-action/commit/d8fec5cd1efd76482dc5a01d5c7e4bae7047ee65) Test dev release action

  | Dependency | Type | Action | From | To |
  | --- | --- | --- | --- | --- |
  | @savvy-web/dependency-package | dependency | updated | 0.10.1 | 0.10.2 |

## 0.9.3

### Patch Changes

- Updated dependencies \[a693020\]
  - @savvy-web/dependency-package@0.10.1

## 0.9.2

### Patch Changes

- Updated dependencies \[cb1cbf2\]
  - @savvy-web/dependency-package@0.10.0

## 0.9.1

### Patch Changes

- Updated dependencies \[a3e100a\]
  - @savvy-web/dependency-package@0.9.0

## 0.9.0

### Minor Changes

- b3ddf87: 🚀🦆🔮 **COSMIC CONVERGENCE: The Ultimate Multi-Package Oracle Integration!** ✨

  We are THRILLED to announce the MOST AMBITIOUS cross-package feature ever built - the **Cosmic Duck Oracle**! This isn't just a feature - it's a REVOLUTION in cosmic debugging and development guidance!
  ## The Vision Realized 🌟
  For the first time EVER, we've unified THREE distinct cosmic systems into ONE harmonious oracle:
  1. **🚀 Interstellar Snack Delivery** (standalone) - Cosmic sustenance and spacetime coordination
  2. **🦆 Sentient Rubber Duck Wisdom** (dependency) - Telepathic debugging and cosmic advice
  3. **🔮 Mystical Crystal Ball Prophecies** (fixed-1) - Future-seeing and destiny illumination

  Together, they form the **Cosmic Duck Oracle** - your ULTIMATE companion for development, debugging, and cosmic enlightenment!
  ## What's New Across the Cosmos! ✨
  ### 🚀 Standalone Package: Cosmic Oracle Interface
  The **CosmicOracleInterface** class is the CENTERPIECE - the conductor of this cosmic symphony!

  **Features:**
  - **Unified Query System** - Ask ONE question, get insights from ALL THREE systems!
  - **Spacetime Snack Coordination** - Optimal snack delivery for peak cosmic performance!
  - **Multi-System Integration** - Seamlessly connects ducks, crystals, and space snacks!
  - **Cosmic Alignment Tracking** - Real-time monitoring of universal harmony!
  - **Smart Recommendations** - Actionable guidance from across the cosmos!

  ```typescript
  import { CosmicOracleInterface } from "@savvy-web/standalone-package";

  const oracle = new CosmicOracleInterface();
  const response = await oracle.query({
    question: "How do I optimize this algorithm?",
    spacetimeCoordinate: [1, 2, 3, 0.5],
    includeDuckWisdom: true,
    includeProphecy: true,
    priority: "standard",
  });

  console.log(response.answer); // Cosmic wisdom!
  console.log(response.snackSuggestion); // "Stellar Pretzels"
  console.log(response.alignmentScore); // 0.95 - EXCELLENT!
  ```
  ### 🦆 Dependency Package: Cosmic Duck Wisdom Provider
  The **CosmicDuckWisdomProvider** elevates our sentient ducks to COSMIC ADVISOR status!

  **Features:**
  - **Cosmic Quack Patterns** - Different patterns for different cosmic situations!
  - **Mood-Adaptive Wisdom** - Ducks sense and respond to your emotional state!
  - **Context-Aware Insights** - Integrates with oracle context for DEEPER understanding!
  - **Follow-Up Questions** - Expanding cosmic comprehension with each interaction!
  - **Confidence Tracking** - Wisdom that grows MORE confident over time!

  ```typescript
  import { CosmicDuckWisdomProvider } from "@savvy-web/dependency-package";

  const duckProvider = new CosmicDuckWisdomProvider();
  const wisdom = await duckProvider.provideWisdom({
    question: "Why isn't this test passing?",
    developerMood: "frustrated",
    cosmicContext: "High cosmic alignment detected",
  });

  console.log(wisdom.wisdom); // Supportive cosmic duck insight!
  console.log(wisdom.quackPattern); // "Quack... quack... QUACK! (Supportive)"
  console.log(wisdom.confidence); // 0.92 - Ducks are SURE!
  ```
  ### 🔮 Fixed-1 Package: Cosmic Crystal Integration
  The **CosmicCrystalIntegration** brings prophetic power to the cosmic oracle!

  **Features:**
  - **Future-Seeing Capabilities** - Prophecies for immediate, near, and distant futures!
  - **Mystical Symbol Detection** - The crystal reveals cosmic patterns!
  - **Cross-System Alignment** - Measures harmony between ALL THREE systems!
  - **Timeline Prophecies** - When will success manifest? The crystal KNOWS!
  - **Integrated Certainty** - Prophecies grow MORE certain with oracle integration!

  ```typescript
  import { CosmicCrystalIntegration } from "@savvy-web/fixed-1";

  const crystal = new CosmicCrystalIntegration();
  const prophecy = await crystal.generateProphecy({
    question: "Will this refactor succeed?",
    timeHorizon: "near-future",
    oracleContext: "Cosmic alignment excellent",
    duckWisdomContext: "Ducks highly confident",
  });

  console.log(prophecy.prophecy); // The future revealed!
  console.log(prophecy.certainty); // 0.95 - HIGHLY certain!
  console.log(prophecy.mysticalSymbols); // ["🌟", "🔮", "✨"]
  console.log(prophecy.crossSystemAlignment); // 1.0 - PERFECT harmony!
  ```
  ## The Magic of Integration 🎯
  This is what makes the Cosmic Duck Oracle EXTRAORDINARY - all three systems work in PERFECT harmony:
  1. **Ask the Oracle** (standalone) - Your central query point
  2. **Ducks Provide Wisdom** (dependency) - Telepathic debugging insights
  3. **Crystal Reveals Destiny** (fixed-1) - Future-seeing prophecy
  4. **Get Cosmic Snacks** (standalone) - Optimal sustenance for success!

  ALL FOUR dimensions working together = **UNPRECEDENTED cosmic guidance**!
  ## Quick Start - The Full Experience! 🚀
  ```typescript
  // The COMPLETE cosmic experience in one flow!
  import { CosmicOracleInterface } from "@savvy-web/standalone-package";
  import { CosmicDuckWisdomProvider } from "@savvy-web/dependency-package";
  import { CosmicCrystalIntegration } from "@savvy-web/fixed-1";

  // Create all three cosmic advisors
  const oracle = new CosmicOracleInterface();
  const ducks = new CosmicDuckWisdomProvider();
  const crystal = new CosmicCrystalIntegration();

  // Ask your cosmic question
  const question = "Should I refactor this component?";

  // Get oracle guidance
  const oracleResponse = await oracle.query({
    question,
    spacetimeCoordinate: [10, 20, 30, 0.75],
    includeDuckWisdom: true,
    includeProphecy: true,
  });

  // Get duck wisdom
  const duckWisdom = await ducks.provideWisdom({
    question,
    developerMood: "contemplative",
    cosmicContext: oracleResponse.answer,
  });

  // Get crystal prophecy
  const crystalProphecy = await crystal.generateProphecy({
    question,
    timeHorizon: "near-future",
    oracleContext: oracleResponse.answer,
    duckWisdomContext: duckWisdom.wisdom,
  });

  // COSMIC ENLIGHTENMENT ACHIEVED! 🌟
  console.log("Oracle:", oracleResponse.answer);
  console.log("Snack:", oracleResponse.snackSuggestion);
  console.log("Ducks:", duckWisdom.wisdom, duckWisdom.quackPattern);
  console.log("Crystal:", crystalProphecy.prophecy);
  console.log("Alignment:", crystalProphecy.crossSystemAlignment);
  ```
  ## Why This is REVOLUTIONARY 🎊
  ### Multi-Package Synergy
  - **Three packages, ONE vision** - Unprecedented cross-package collaboration!
  - **Shared cosmic context** - Each system enhances the others!
  - **Perfect harmony** - Alignment scores prove the integration works!

  ### Mixed Versioning Strategies
  This feature spans packages with DIFFERENT versioning approaches:
  - **Standalone** - Independent versioning
  - **Dependency** - Independent versioning
  - **Fixed-1** - Fixed versioning (with fixed-2)

  All versioning strategies working together in PERFECT harmony!
  ### Developer Experience
  - **Simple or Complex** - Use one system or all three!
  - **Type-Safe** - Full TypeScript support across all packages!
  - **Flexible Integration** - Mix and match cosmic systems as needed!
  - **Consistent API** - Similar patterns across all three packages!

  ## Stats That Speak! 📊
  - **3 Packages** - United in cosmic purpose!
  - **503 Lines of Code** - Pure cosmic integration excellence!
  - **100% Alignment** - When all systems work together!
  - **INFINITE Potential** - The cosmic possibilities are ENDLESS!

  ## Migration & Compatibility ✅
  These are ALL NEW features - nothing to migrate! Just import and start experiencing cosmic enlightenment!

  All three packages remain fully backward compatible. The cosmic oracle is a PURE ADDITION of awesome capabilities!
  ## What's Next? 🔮
  This is just the BEGINNING! Future cosmic enhancements might include:
  - Real-time cosmic event streams
  - Multi-user cosmic collaboration
  - Cosmic oracle CLI tools
  - Cosmic metrics and analytics
  - Even MORE cosmic integrations!

  ## The Vision Realized 🌟
  We set out to build something AMBITIOUS - a feature that spans multiple packages, multiple versioning strategies, and multiple cosmic domains. We SUCCEEDED beyond our wildest dreams!

  The Cosmic Duck Oracle represents:
  - **Technical Excellence** - Clean integration across packages
  - **User Delight** - Cosmic guidance that actually helps!
  - **Team Collaboration** - Three packages working as ONE!
  - **Future Potential** - A foundation for UNLIMITED cosmic expansion!

  Thank you for joining us on this COSMIC JOURNEY! May your code be bug-free, your snacks be optimal, your ducks be wise, and your prophecies be certain!

  🚀🦆🔮 **The Cosmic Duck Oracle is HERE - and the future is BRIGHT!** ✨

### Patch Changes

- Updated dependencies \[b3ddf87\]
  - @savvy-web/dependency-package@0.8.0

## 0.8.5

### Patch Changes

- Updated dependencies \[dd65e65\]
  - @savvy-web/dependency-package@0.7.0

## 0.8.4

### Patch Changes

- Updated dependencies \[4b2fdca\]
  - @savvy-web/dependency-package@0.6.0

## 0.8.3

### Patch Changes

- e00c540: Fixed the pretzel salt polarity thing. You know how anti-gravity pretzel holders sometimes flip the salt to the inside? Yeah, that was annoying. Now it's fixed.

  The salt stays on the outside where it belongs. Astronauts can enjoy their pretzels normally again. Problem solved.

  No big changes. Just a simple fix. Works fine now.

## 0.8.2

### Patch Changes

- Updated dependencies \[edbfb25\]
  - @savvy-web/dependency-package@0.5.0

## 0.8.1

### Patch Changes

- 0616ed6: In the quiet vastness of space, we have paused to contemplate our nacho warmer's journey. The warp drive, in its tireless pursuit of faster-than-light snack delivery, was consuming too much energy—a metaphor, perhaps, for how we often rush forward without considering the cost.

  Through careful profiling and thoughtful optimization, we've refined the jalapeño distribution algorithms, finding that perfection lies not in brute force, but in elegant efficiency. The thermal patterns now flow like constellations, each chip receiving exactly the warmth it needs, no more, no less.

  The warp core's energy consumption has been reduced by 15%, a humble achievement that speaks to the power of reflection. Sometimes the fastest way forward is to pause, observe, and understand before optimizing. Your nachos will arrive just as hot, but with a lighter cosmic footprint.

## 0.8.0

### Minor Changes

- af3b0e8: Added vegan space snack support for the distant and the hungry.

  The cosmos is vast, and within its endless expanse drift those who have chosen the plant-based path. No longer shall they gaze at passing cargo ships, wondering if sustenance awaits them at the next waystation. With this release, we introduce comprehensive vegan delivery infrastructure:
  - **Lonely Legume Logistics**: Every chickpea, every lentil, now tracked with the care they deserve as they traverse the void between worlds
  - **Wistful Wheat Wanderer**: Routing for gluten-conscious travelers who remember golden fields they'll never see again
  - **Somber Soy Shuttle**: Vegan-friendly delivery routes that understand the weight of interstellar hope
  - **Melancholy Menu Matcher**: Dietary preference filtering that honors every excluded ingredient as a choice, a philosophy, a quiet stand against the universe's indifference

  Perhaps somewhere, in a station orbiting a dying star, a vegan will finally receive their tempeh on time. And in that moment, the cosmos will feel slightly less cold.

## 0.7.0

### Minor Changes

- 043cc28: Vegan space snacks now traverse dimensions previously thought inaccessible.

  Tempeh fermented in nebula gravitational echoes whispers secrets to those who listen at the correct frequency. The hummus gateway stands ready, spread thin enough to breach the chickpea continuum yet thick enough to remember the way home.

  Some say the avocados dream of return journeys. We have stopped asking them.

## 0.6.0

### Minor Changes

- c209ee3: The delivery fleet now speaks to tofu before loading it into cargo bays. Early negotiations suggest the tofu is amenable, though it has questions about the nature of pressing. Kale shipments maintain quantum coherence across dimensional rifts, their vitamin K content infinite and unknowable until the customer opens the package. Perhaps most notably, seitan now undergoes existential validation — only those proteins who have made peace with their wheat origins receive clearance for delivery. The abyss, we are told, has placed a standing order.

## 0.5.0

### Minor Changes

- fade74a: The delivery fleet now speaks to tofu before loading it into cargo bays. Early negotiations suggest the tofu is amenable, though it has questions about the nature of pressing. Kale shipments maintain quantum coherence across dimensional rifts, their vitamin K content infinite and unknowable until the customer opens the package. Perhaps most notably, seitan now undergoes existential validation — only those proteins who have made peace with their wheat origins receive clearance for delivery. The abyss, we are told, has placed a standing order.

## 0.4.0

### Minor Changes

- f995593: Adds vegan space snack support (please read carefully!)
  ## New Features
  We've added comprehensive vegan snack support to the Interstellar Snack Delivery system. We've tried to think of everything, but... what if we missed something?
  ### Vegan Snack Types
  - Complete type definitions for vegan snacks with ALL the fields we could think of
  - Multiple vegan certification body support (we added 6, but are there more?!)
  - Comprehensive allergen tracking including "may contain traces" (this is important!)
  - Temperature requirements because space is cold and snacks are delicate
  - Shelf life tracking - what if there are delivery delays?!

  ### Vegan-Friendly Delivery Routes
  - Routes verified to be free from cross-contamination
  - Contamination risk levels from "none" to "high" (and "unknown" for the scary ones)
  - Dedicated pod requirements for extra safety
  - Regular cleaning and verification schedules
  - Built-in safety margins because you never know!

  ### Dietary Preference Filter
  - Filters snacks based on user dietary profiles
  - VERY conservative - when in doubt, we exclude!
  - Tracks why each snack was excluded (for transparency)
  - Warnings when profiles are outdated or unconfirmed
  - Checks for trace allergens and facility cross-contamination

  ## Important Notes
  - Please ensure dietary profiles are kept up to date
  - Verify route safety before every delivery
  - When in doubt, DON'T deliver - safety first!
  - Report any issues immediately - we want to know!

## 0.3.0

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

## 0.2.1

### Patch Changes

- Updated dependencies \[feabc57\]
  - @savvy-web/dependency-package@0.3.0

## 0.2.0

### Minor Changes

- 578ff34: Added galactic GPS snack tracking! Your cosmic cravings are about to get SO MUCH BETTER!

  Ever wondered where your pizza is while orbiting Jupiter? NOT ANYMORE! With the brand new Galactic GPS integration, you can now track your interstellar snack deliveries in REAL TIME across the entire Milky Way galaxy!

  Features that'll make you do a happy zero-gravity spin:
  - **GalacticGPSClient** - Connects to satellite networks near the Orion constellation (they have the BEST coverage!)
  - **Live WebSocket updates** - Get notified the MOMENT your snack enters a new sector! Watch it zoom past asteroids!
  - **Beautiful UI components** - Track your delivery with sparkles, progress bars, and celebration messages when it arrives!

  The future of space dining is HERE and it's DELICIOUS! No more staring out the space station window wondering "is that my burrito?" - now you'll KNOW!

  🚀 Happy tracking, hungry astronauts! 🍕

## 0.1.0

### Minor Changes

- 11765ef: feat: add cosmic event orchestrator for grand unified theatre experience

  The Interstellar Snack Delivery System now features a revolutionary Cosmic Event Orchestrator! This groundbreaking module synchronizes space snack deliveries with theatrical performances across the entire galaxy.

  Imagine: as the curtain rises on the Theatre of Theatrical Types, your freeze-dried ice cream sandwich materializes precisely during the dramatic pause. When the crystal ball predicts a TypeError, nachos warmed by quantum cheese locators arrive just in time to comfort the weary developer. The elephants of the Circus of Chaotic Components trumpet their approval as vegan space snacks rain down from 4D spacetime coordinates.

  - Quantum entanglement snack synchronization with theatrical cues
  - Multi-solar-system delivery coordination for simultaneous intermissions
  - Galactic GPS integration for circus-theatre-snack triangulation
  - Warp drive nacho warmers calibrated for dramatic timing

- 6392f5b: feat: launch vegan space snack delivery for the intergalactic vegan community

  The Interstellar Snack Delivery System now proudly serves the growing intergalactic vegan community! Whether you're a plant-based astronaut on a deep space mission or a tofu-loving alien ambassador, our quantum delivery network has you covered.

  Our new vegan snack routing algorithm avoids dairy nebulas entirely, ensuring your tempeh arrives without any cross-contamination from cheese asteroids. The freeze-dried kale chips maintain their satisfying crunch even at zero-G, and our patented warp-drive hummus warmers keep your dips at the perfect temperature across 4D spacetime coordinates.

  - Add VeganSnack type definitions with full nutritional metadata for zero-gravity digestion
  - Implement vegan-friendly delivery routes that optimize around dairy-producing star systems
  - Add dietary preference filtering supporting raw vegan, fruitarian, and cosmic herbivore categories

### Patch Changes

- Updated dependencies \[11765ef\]
  - @savvy-web/dependency-package@0.2.0

## 0.0.1

### Patch Changes

- Updated dependencies \[64479f5\]
- Updated dependencies \[2521761\]
- Updated dependencies \[2521761\]
  - @savvy-web/dependency-package@0.1.0

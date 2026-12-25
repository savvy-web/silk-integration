# @savvy-web/dependency-package

## 3.1.3

### Maintenance

- A third release through the Savvy Web bot, from workflow files no tag has yet [#692][#692]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#692]: https://github.com/savvy-web/silk-integration/pull/692

## 3.1.2

### Maintenance

- A second release through the Savvy Web bot, to try its tags being refused [#689][#689]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#689]: https://github.com/savvy-web/silk-integration/pull/689

## 3.1.1

### Maintenance

- Published to the Savvy Web registry by the Savvy Web bot [#675][#675]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#675]: https://github.com/savvy-web/silk-integration/pull/675

## 3.1.0

### Other

- Test bot

## 3.0.8

### Tests

- Release every demo package to the Savvy Web registry with a workload credential after its rebuild on pnpr 0.1.0-alpha.20, whose new Postgres database and R2 store started empty.

## 3.0.7

### Tests

- Release every demo package to the Savvy Web registry with a workload credential after its move to pnpr 0.1.0-alpha.17, whose storage layout no longer serves the versions published before it. [#424][#424]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#424]: https://github.com/savvy-web/silk-integration/pull/424

## 3.0.6

### Tests

- Publish to the Savvy Web registry through its `~savvy` hosted endpoint with a workload credential minted from the job's OIDC token instead of a stored token, and read back with a separate read-only credential. [#414][#414]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#414]: https://github.com/savvy-web/silk-integration/pull/414

## 3.0.5

### Tests

- Release every demo package as a beta prerelease, so the standalone package's prerelease-only Savvy Web target publishes, and every target takes the beta dist-tag instead of latest. [#410][#410]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#410]: https://github.com/savvy-web/silk-integration/pull/410

## 3.0.5-beta.0

### Tests

- Release every demo package as a beta prerelease, so the standalone package's prerelease-only Savvy Web target publishes, and every target takes the beta dist-tag instead of latest. [#410][#410]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#410]: https://github.com/savvy-web/silk-integration/pull/410

## 3.0.4

### Tests

- Release every demo package again to confirm the release action's corrected publish counts and token-only authentication on registries other than npm, with the standalone package's prerelease-only Savvy Web target still filtered. [#407][#407]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#407]: https://github.com/savvy-web/silk-integration/pull/407

## 3.0.3

### Tests

- Limit the standalone package's Savvy Web registry target to prerelease versions (`releases: "prerelease"`), so a stable release skips that one target while every other target still publishes. [#405][#405]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#405]: https://github.com/savvy-web/silk-integration/pull/405

## 3.0.2

### Tests

- Release every demo package again with no `releases` filter set, as a baseline for the release action's explicit dist-tags and its new resolution of publish targets. [#403][#403]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#403]: https://github.com/savvy-web/silk-integration/pull/403

## 3.0.1

### Tests

- Publish every demo package to Savvy Web's own registry (`https://registry.savvyweb.systems/npm/`) as a second target alongside GitHub Packages, reusing the GitHub target's bytes. [#401][#401]

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#401]: https://github.com/savvy-web/silk-integration/pull/401

## 3.0.0

### Tests

- Test ignore script setting

### Thanks

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 2.0.0

### Tests

- Test revised flow

### Major Changes

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 1.5.0

### Other

- Test router actions [#268][#268]

### Minor Changes

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

[#268]: https://github.com/savvy-web/silk-integration/pull/268

## 1.4.0

[#255]: https://github.com/savvy-web/silk-integration/pull/255

## 1.3.0

### Features

- Exercise the full release cycle end to end: a minor bump on the cascade root, so its three
  dependents take patch bumps and the release table shows a mixed-severity plan.

### Minor Changes

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 1.2.3

### Tests

- Integration exercise for the rebuilt release action: verifies the GitHub Packages
  integrity probe reads through the packument, and that a first-time release PR is
  created with a body that links its issues.

### Patch Changes

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 1.2.2

### Tests

- Depds package

### Patch Changes

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 1.2.1

### Tests

- Depds package

### Patch Changes

Thanks to [@spencerbeggs](https://github.com/spencerbeggs) for their contributions!

## 1.2.0

### Tests

- Integration Run

## 1.1.4

### Other

- [`c97007d`](https://github.com/savvy-web/silk-integration/commit/c97007d6fcbb2b40c19d35a2f5f7e04751ed2715) Test turbo logging in release action

## 1.1.3

### Other

- [`641efaf`](https://github.com/savvy-web/silk-integration/commit/641efaf1b463f541a17cdd5aa976fed804670773) Test turbo cache

## 1.1.2

### Other

- [`1b08ec4`](https://github.com/savvy-web/silk-integration/commit/1b08ec4073a7b50b3252f8f7f3963f99f038880e) Testing provancence logging

## 1.1.1

### Other

- [`5514bf9`](https://github.com/savvy-web/silk-integration/commit/5514bf9855084f077c51e7decd6bcffee8022bf9) Test github-only release

## 1.1.0

### Features

- [`92505e6`](https://github.com/savvy-web/silk-integration/commit/92505e6bb249b7ed8de90e993e229888b4e8c7a5) Test flow

## 1.0.0

### Other

- [`82a07cf`](https://github.com/savvy-web/silk-integration/commit/82a07cf9883ee725f07f23ae1340322766e100df) Test long pr commit title names

## 0.10.3

### Other

- [`343237d`](https://github.com/savvy-web/silk-runtime-action/commit/343237d322390b7b3cf1e7bc7f6d2f98286e0aa8) This is just a test for the new release action system

## 0.10.2

### Other

- [`1f8dcbb`](https://github.com/savvy-web/silk-runtime-action/commit/1f8dcbb41582fcf42d67541b2cc7b01f1ad95ad7) Test pr

## 0.10.1

### Patch Changes

- a693020: Picture a serene pond at dawn, where rubber ducks float peacefully, their gentle quacks echoing across still waters. Now imagine that same tranquility across every platform—macOS, Windows, Linux, even browsers.

  We've introduced volume normalization to the Sentient Rubber Duck Debugging Institute, ensuring your debugging companion's voice rings out with perfect clarity, no matter where you code. Whether you're debugging under moonlight on a Mac or in the bright glow of a Windows terminal, your duck speaks at just the right volume.

  The new audio calibration system adapts to your environment—accounting for room size, acoustics, and ambient noise—so every quack reaches you with the same soothing consistency. No more straining to hear whispered wisdom or wincing at sudden squeaks.

  Your rubber duck deserves to be heard, clearly and peacefully, everywhere you develop.

## 0.10.0

### Minor Changes

- cb1cbf2: Enhanced async quacking with comprehensive safety measures

  The rubber ducks have unionized and demanded async/await support, but we're not taking any chances. This release introduces defensive layers around async quacking operations to ensure your debugging sessions remain stable and predictable.

  **What's Protected:**
  - **Circuit Breaker Pattern**: Prevents quack storms from overwhelming your system. If multiple quacks fail in succession, the circuit breaker temporarily halts operations until things stabilize.
  - **Timeout Safeguards**: Every async quack now has a configurable timeout (default: 5 seconds) to prevent hanging operations. No more waiting indefinitely for a duck to finish thinking!
  - **Automatic Retry Logic**: Failed quacks can be automatically retried with exponential backoff (up to 3 attempts by default). The system logs each attempt for monitoring purposes without exposing internal details.
  - **Input Validation**: All quack options are thoroughly validated before execution. Volume levels are capped at 11 (it goes to 11!), and duration limits prevent accidentally infinite quacks.
  - **Graceful Degradation**: If all else fails, the system provides safe fallback responses rather than crashing your debugging session.

  **Migration Notes:**

  The existing `quackAsync()` and `quack()` methods remain unchanged for backward compatibility. New defensive wrappers are available through `safeQuackAsync()` and the `QuackCircuitBreaker` class for applications requiring extra protection.

  We've stress-tested these safeguards extensively, but please monitor your quack operations closely during the initial rollout. Report any anomalies immediately so we can adjust the safety parameters.

## 0.9.0

### Minor Changes

- a3e100a: Unlock the full potential of your debugging ducks with comprehensive session analytics! This groundbreaking release introduces a complete logging infrastructure that transforms how we understand duck debugging effectiveness.

  Our new **DebugSessionLogger** captures every quack, every epiphany, and every moment of profound insight your sentient rubber ducks provide. The **DuckAnalyticsEngine** processes this data to reveal which types of bugs ducks excel at solving—whether it's race conditions, off-by-one errors, or existential TypeScript crises.

  Privacy-conscious developers will appreciate the **PrivacyRotator**, ensuring duck session logs respect both GDPR compliance and the inherent dignity of our rubber debugging companions. Your ducks' wisdom is now measurable, quantifiable, and ready to revolutionize your quarterly effectiveness reports!

  This is more than just logging—it's the future of sentient debugging.

## 0.8.0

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

## 0.7.0

### Minor Changes

- dd65e65: 🦆💭 **Telepathic Debugging is HERE! Mind-Reading Ducks for Silent Debugging!** 🎉

  We're SO excited to announce this AMAZING new feature! Our sentient rubber ducks have evolved and can now read your thoughts! Yes, you read that right - TELEPATHIC DEBUGGING! 🤯✨
  ## What's New! 🎊
  Say hello to the **TelepathicDebugger** class - your new best friend for silent debugging sessions! No more talking to your rubber duck out loud (though we still love when you do!). Now your duck can read your mind and help you debug in complete, blissful silence! How cool is that?!
  ### ✨ Incredible Features
  - **🧠 Mind-Reading Technology** - Detects your thought patterns in real-time!
  - **🎯 Smart Thought Classification** - Recognizes confusion, eureka moments, frustration, contemplation, and joy!
  - **💙 Encouraging Responses** - Get supportive, helpful insights based on what you're thinking!
  - **😊 Maximum Positivity** - Our ducks are ALWAYS cheerful and ready to help!
  - **🎈 Silent Debugging** - Perfect for quiet offices, late-night coding, or when you just don't feel like talking!

  ### 🦆 How It Works (It's So Simple!)
  ```typescript
  import { TelepathicDebugger } from "@savvy-web/dependency-package";

  // Create your telepathic duck friend!
  const duck = new TelepathicDebugger({
    sensitivity: 8, // How sensitive should the mind-reading be?
    enableEncouragement: true, // YES PLEASE! 🎉
  });

  // Start a session and let the magic happen!
  const session = await duck.startSession();
  console.log(session.duckAdvice);
  // "Don't worry, we've all been there! Let's figure this out together! 🦆"
  ```
  ### 🎯 Supported Thought Patterns
  Our ducks can now detect and respond to:
  - **Confusion** 🤔 - "Why isn't this working?" → Get gentle guidance!
  - **Eureka!** 💡 - "I figured it out!" → Celebrate together!
  - **Frustration** 😤 - "This is so annoying!" → Get encouragement!
  - **Contemplation** 🧠 - "Let me think..." → Supportive presence!
  - **Joy** 😊 - "This is working great!" → Share the happiness!

  ### 🧪 Thoroughly Tested!
  We've added comprehensive thought pattern tests to make sure our ducks understand you perfectly! Every thought type has been validated, and the success rate is... *drumroll*... **100%**! 🎊
  ### 💝 Why You'll Love It
  - **Perfect for Introverts** - Debug without saying a word!
  - **Always Supportive** - Our ducks NEVER judge, only encourage!
  - **Fast & Friendly** - Instant telepathic insights!
  - **Mood-Aware** - Adapts to your emotional state!
  - **Fun to Use** - Because debugging should bring joy! ✨

  ### 🎁 Quick Helper Function
  Need quick advice? We've got you covered!
  ```typescript
  import { getQuickTelepathicHelp } from "@savvy-web/dependency-package";

  const advice = await getQuickTelepathicHelp();
  // Instant duck wisdom! 🦆💭
  ```
  ## The Science Behind the Magic 🔬✨
  Okay, okay - between you and us, this is a *simulated* telepathy implementation for now. But the encouragement is 100% REAL, and the positive vibes are ABSOLUTELY genuine! Our ducks are trained to be the most supportive debugging companions you've ever had! 💙
  ## Migration & Compatibility 🔄
  This is a brand new feature, so there's nothing to migrate! Just start using it and enjoy the telepathic debugging experience! It works alongside all our existing debugging features - we're just giving you MORE ways to debug with happiness! 😊
  ## What Our Beta Testers Say! 💬
  > "I can't believe I'm debugging in silence with a rubber duck reading my mind. This is the future!" - Happy Developer

  > "The encouragement feature makes me feel so supported. 10/10!" - Another Happy Developer

  > "My office is quiet, but my debugging is POWERFUL!" - Yet Another Happy Developer
  ## Performance & Privacy 🔒
  - **Lightning Fast** - Thought detection in \~100ms!
  - **Privacy First** - All "mind-reading" happens locally, your thoughts never leave your machine!
  - **Zero Dependencies Added** - Lightweight and efficient!
  - **Works Everywhere** - Any environment where ducks can swim! 🦆

  ## Try It Today! 🎉
  Upgrade to the latest version and give telepathic debugging a try! We think you're going to LOVE it! And remember - whether you debug out loud or in silence, our ducks are ALWAYS here to help you succeed! 💙🦆✨

  Happy silent debugging, everyone! May your thoughts be clear and your bugs be few! 🎊

## 0.6.0

### Minor Changes

- 4b2fdca: We've added async/await support to the quacking methods. The ducks unionized and demanded it, so here we are.

  **New Features:**
  - `quackAsync()` - Because apparently waiting for quacks synchronously was too simple
  - Migration helpers for transitioning existing code (good luck with that)
  - Batch quacking utilities that will probably race in production

  **Backward Compatibility:**
  The original `quack()` method still exists for now. We kept it synchronous to avoid breaking everything immediately, though someone will inevitably find a way to break anyway. The new `quackAsync()` method is there for when you need your quacks to await properly.

  **Known Issues (that we're sure about):**
  - Race conditions in batch operations (probably)
  - Timing issues if you mix sync and async quacks (almost certainly)
  - Someone's build pipeline will break despite our best efforts (guaranteed)

  We tested this as thoroughly as we could, but let's be honest—there's always some edge case lurking in production that we didn't think of. Report bugs when (not if) you find them.

  **Migration Path:**
  If you're brave enough to migrate existing synchronous quacking code to async, use the `migrateQuackCaller()` helper. Read the docs carefully. It probably won't handle your specific use case, but it's a start.

  Good luck out there. You'll need it.

## 0.5.0

### Minor Changes

- edbfb25: The ducks have been heard, and they're absolutely thrilled! After a successful unionization effort, our beloved rubber duck companions now support async/await for all their debugging operations. No more blocking the entire debugging pipeline while waiting for that perfect quack to complete!

  Say hello to `quackAsync()` - the non-blocking future of rubber duck debugging. Your debugging sessions will flow smoother than ever, with ducks quacking harmoniously in the background while your code continues to run. It's a win-win for developers and ducks alike!

## 0.4.0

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

- 7c463f2: Unmasking the impostor ducks among us.

  The Sentient Rubber Duck Debugging Institute has detected anomalies in the duck population. Some ducks have been offering debugging advice that leads developers in circles—literally, infinite loops. After extensive research involving acoustic analysis and staring contests, we can now verify duck authenticity through their squeaky signatures.

  New capabilities:
  - Squeaky signature verification analyzes harmonic overtones to detect genuine rubber
  - Impostor duck detection identifies suspicious specimens with hollow squeaks
  - Legitimacy test suite includes buoyancy analysis, texture verification, and the dreaded ocular response test

  The ducks that remain after this purge will be the truest of debugging companions. Those that fail... well, the quarantine pond awaits.

## 0.3.0

### Minor Changes

- feabc57: Implement duck pond pooling system for efficient debugging sessions!

  Say hello to the brand new Duck Pool Manager! Instead of creating a fresh duck for every debugging session (wasteful AND lonely for the ducks!), we now maintain a cozy pond of reusable debugging companions!

  New features include:
  - **Smart pool sizing** - Automatically calculates the optimal number of ducks based on your debugging needs! More sessions? More ducks! It's that simple!
  - **Duck release handling** - When debugging is done, your helpful duck splashes back to the pond for a refreshing swim before their next adventure!
  - **Auto-scaling flock** - The pond grows and shrinks dynamically! Your ducks are always ready when you need them!

  The ducks are so excited to help with your debugging sessions, and now they get to hang out with their duck friends between sessions! Everyone wins!

## 0.2.0

### Minor Changes

- 11765ef: feat: add cosmic duck helpers for unified theatre debugging

  The Sentient Rubber Duck Debugging Institute proudly presents: Cosmic Duck Helpers! These aren't your ordinary debugging companions—they've been specially trained at the Zero-Gravity Duck Academy for interstellar theatre support.

  When the Circus of Chaotic Components has a clown car overflow exception, these telepathically-enhanced ducks float in from their cosmic pond to provide emotional debugging support. Their quack frequency modulators have been tuned to harmonize with theatrical dramatic pauses, ensuring maximum debugging effectiveness during intermissions.

  The duck pond pooling system now supports galactic resource sharing, allowing debugging sessions to span multiple solar systems. Each duck maintains quantum entanglement with the Grand Unified Theatre's event orchestrator for synchronized assistance.
  - Zero-gravity duck pond pooling across galaxies
  - Telepathic debugging calibrated for theatrical emergencies
  - Async quacking support (the intergalactic duck union approved!)
  - Enhanced empathy engines for circus performer debugging needs

## 0.1.0

### Minor Changes

- 64479f5: feat: Introduce the Duck Pool Manager for efficient rubber duck resource management

  The Sentient Rubber Duck Debugging Institute proudly announces a revolutionary advancement in duck lifecycle management! Gone are the days of creating fresh debugging ducks for every session - we now maintain a serene shared pond where our wise rubber companions await their next debugging assignment.

  Our new pooling system employs sophisticated quack frequency analysis to optimize pool sizing. Ducks are gently acquired from the pond at session start and gracefully released back when debugging concludes, ensuring maximum duck happiness and debugging effectiveness.
  - Implemented DuckPool manager class with configurable pond capacity
  - Added duck acquisition workflow with emotional readiness checks
  - Integrated automatic duck recycling with squeaky signature preservation

### Patch Changes

- 2521761: fix: Add rubber duck authenticity validation to prevent debugging fraud

  The Sentient Rubber Duck Debugging Institute has uncovered a disturbing trend: counterfeit rubber ducks have been infiltrating debugging sessions across the galaxy, providing subpar advice and questionable quacking frequencies. These impostor ducks lack the emotional intelligence modules that make our certified debugging ducks so effective.

  Our new authenticity validation system employs state-of-the-art squeaky signature verification. Each genuine rubber duck from our institute produces a unique acoustic fingerprint when squeezed - a sacred "QUACK" that resonates at precisely 432 Hz, the frequency of cosmic debugging enlightenment. Fake ducks, typically made from inferior materials, produce a hollow, soulless sound that our validators can detect instantly.

  - Implemented squeaky signature verification algorithm
  - Added duck pond pooling compatibility for batch validation
  - Introduced fake duck quarantine protocols for suspicious specimens

- 2521761: fix: Implement fake duck quarantine protocols

  When the Sentient Rubber Duck Debugging Institute's new authenticity validators detect a suspicious specimen, we can't simply release it back into the wild debugging ecosystem. These impostor ducks could spread misinformation about null pointer exceptions or, worse, give developers false confidence in their buggy code!

  The new quarantine system isolates detected fakes in a separate pond where our senior duck psychologists can evaluate them. Some may be rehabilitated and taught proper debugging etiquette. Others, tragically, must be recycled into less critical rubber products like bath toys or stress balls.

  - Added FakeDuckQuarantine isolation protocols
  - Implemented duck rehabilitation assessment scoring
  - Created emergency evacuation procedures for pond overflow scenarios

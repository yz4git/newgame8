# VESPER — Combat feel reference and QA (v0.3)

## Adopted sources and decisions
- [game-core: Core principles](https://github.com/yz4git/game-core/blob/main/docs/core-principles.md): fewer inputs with more uses; clear counterplay; teach, test, combine. Applied to reflected projectiles, earned evasion and riposte, introductory solo encounter.
- [Playtest review](https://github.com/yz4git/game-core/blob/main/docs/playtest-review.md): core input and readability first.
- [Encounter & camera](https://github.com/yz4git/game-core/blob/main/docs/encounter-and-camera-design.md): avoid simultaneous close threats; separate melee sector, ranged lane and radial boss danger.
- [Fighting game design](https://github.com/yz4git/game-core/blob/main/docs/fighting-game-design.md): action recovery, counterplay, advantage.
- [Audio as gameplay](https://github.com/yz4git/game-core/blob/main/docs/audio-as-gameplay.md): duck music for impact; visual warning remains sufficient for silent play.
- [Procedural QA](https://github.com/yz4git/game-core/blob/main/docs/metamorphic-procedural-qa.md): distinguish generation validity from actual play quality.
- [Game feel skill](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/game-feel/SKILL.md), [input systems](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/input-systems/SKILL.md), [audio design](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/disciplines/audio-design/SKILL.md): impact tiers, buffered actions, stick deadzone, smooth visual camera shake and reduced-motion setting.
- [Steve Swink: Principles of Virtual Sensation](https://www.gamedeveloper.com/design/principles-of-virtual-sensation): responsive, predictable control and meaningful feedback.
- Poly Fighter lessons: telegraph -> active -> recovery; reward avoidance only at actual threat contact; separate render effects from collision logic. No mocap or external media imported.

## v0.3 tuning
- Fixed 60 Hz simulation, attack buffer 160 ms, dash 140 ms, parry 130 ms, held attack retained; clear buffers when leaving play or losing focus.
- Input retained through real-time hit-stop. Normal hit 45 ms; heavy third hit 75 ms. Camera-only smooth shake; OS reduced-motion preference disables shake.
- Parry grants a timed riposte (1.8 s, 54 damage before boss modifiers); incoming ranged shots can reflect. Perfect evade rewards only actual invulnerable threat contact during dash, once per dash window.
- Enemy windup locked to direction; melee sector, ranged line, radial boss indicators. Nearby enemy attack slots reduce overlapping attacks.
- Stage 1 solo encounter -> brief rest -> mixed wave; later areas maintain existing combat grammar.
- Stick radial deadzone 13%; movement acceleration and braking increased.
- Music ducks during impact. HUD communicates counter availability, cooldown, damage cause, and skill stats.

## Verification
Run node tests/feel.cjs. This tests game logic under a simulated DOM, not GPU output, sound quality or real mobile feel. Browser QA remains in .github/workflows/qa.yml. Do not claim the game is commercial quality or 60 fps on an actual iPhone without measured evidence.

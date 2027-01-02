# Changelog

## [13.9.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v13.8.0...v13.9.0) (2027-01-02)


### Features

* **api:** api update ([#1865](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1865)) ([06d0b3e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/06d0b3e5557d85bd5c4536dc9077d3e7bdd65dcc))


### Chores

* fold next into main ([d903d9e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d903d9eb1747d6243e685e51149b46a3798711c1))

## [13.8.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v13.7.0...v13.8.0) (2027-01-02)


### Features

* **api:** api update ([#1862](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1862)) ([1ab8bee](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1ab8bee5156ac57b08af1a08a94edc776e826ee0))


### Chores

* fold next into main ([1176dcb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1176dcb477a18e0cbcd8453feeee3953132c3908))

## [13.7.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v13.6.0...v13.7.0) (2027-01-02)


### Features

* **api:** api update ([#1859](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1859)) ([578bc5a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/578bc5adf5565f953d7e0d81edbff78c036d85da))


### Chores

* fold next into main ([f734549](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f734549cf9ed60f260185fffcba2d0c73b59b658))

## [13.6.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v13.5.0...v13.6.0) (2027-01-01)


### Features

* **api:** api update ([#1856](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1856)) ([56b11fa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/56b11fa4386d2343c31c83b6c9aa462169559ee0))


### Chores

* fold next into main ([dfe7cae](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dfe7caed7296e4f1fe5637181d9250e230a8533c))

## [13.5.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v13.4.0...v13.5.0) (2027-01-01)


### Features

* **api:** api update ([#1853](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1853)) ([8f9d053](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8f9d053594d9bd67e3099ea0413deebf5369d50b))


### Chores

* fold next into main ([01eabf1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/01eabf13406f6c42c1ddda0e36297f87e6723b2e))

## [13.4.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v13.3.0...v13.4.0) (2027-01-01)


### Features

* **api:** api update ([#1850](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1850)) ([e7c19ad](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e7c19ad97a52a966ba02252c97ba764250e98b0a))


### Chores

* fold next into main ([101d1d4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/101d1d4df9390b321a8392a7f8dd43f3c55412b1))

## [13.3.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v13.2.0...v13.3.0) (2027-01-01)


### Features

* **api:** api update ([#1847](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1847)) ([6f64b8f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6f64b8f01ee63517e097b47dafcd88c8fcd949a2))


### Chores

* fold next into main ([8d6ec4b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8d6ec4bbd0185cc3e64c50624438180d7cb0165b))

## [13.2.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v13.1.0...v13.2.0) (2026-12-31)


### Features

* **api:** api update ([#1844](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1844)) ([686a930](https://github.com/roarkhq/sdk-roark-analytics-node/commit/686a9306d31b13205a9d8348a77cf49ceecb7bf2))


### Chores

* fold next into main ([9461235](https://github.com/roarkhq/sdk-roark-analytics-node/commit/94612350823a604875fe68ce1000663d25e0c782))

## [13.1.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v13.0.0...v13.1.0) (2026-12-31)


### Features

* **api:** api update ([#1841](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1841)) ([41fca5c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/41fca5cedf250fd96529533390227948e6e186ac))


### Chores

* fold next into main ([ba00a12](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ba00a12112a7d8f588f070387a81961dc9cef460))

## [13.0.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v12.12.0...v13.0.0) (2026-12-31)


### ⚠ BREAKING CHANGES

* **api:** agent turn-taking `openaiRealtime` is now a union of two shapes (`TurnTaking.UnionMember0 | TurnTaking.UnionMember1`, by pauses or by meaning), so the 21 nested `...TurnTaking.OpenaiRealtime` types are gone. The live report document returned by `liveReport.getDocument` is now the named type `LiveReportDocumentDetail`, and the 35 nested types under `LiveReportGetDocumentResponse` (`.Data`, `.Data.Document`, `.Theme`, `.SuggestedMetric`, ...) are now under `LiveReportDocumentDetail`. JSON fields are unchanged.

### Features

* **api:** api update ([#1838](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1838)) ([eab4f78](https://github.com/roarkhq/sdk-roark-analytics-node/commit/eab4f7827f0b1c247c5d5d6dccccec64b6d35f05))


### Chores

* fold next into main ([f31b8d0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f31b8d00bbaffcc438574ff4ab56dfe5b495dc85))

## [12.12.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v12.11.0...v12.12.0) (2026-12-30)


### Features

* **api:** api update ([#1835](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1835)) ([a0ca688](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a0ca688339da99d776fe7f4be4450d92ca237ea6))


### Chores

* fold next into main ([d449929](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d4499293444ee5a098da12d206090b0015b20743))

## [12.11.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v12.10.0...v12.11.0) (2026-12-30)


### Features

* **api:** api update ([#1832](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1832)) ([a698df9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a698df9607de77f75403ba1977a2d30769694a62))


### Chores

* fold next into main ([6e813a6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6e813a6965cb63acf33b85822ebcfbe8be517b33))

## [12.10.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v12.9.0...v12.10.0) (2026-12-30)


### Features

* **api:** api update ([#1829](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1829)) ([7f3362e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7f3362ee8c6b8b09646a30632f7bc5f549a85e47))


### Chores

* fold next into main ([833e4d0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/833e4d00eb69bd555a14280c8d68559237f6afc5))

## [12.9.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v12.8.0...v12.9.0) (2026-12-30)


### Features

* **api:** api update ([#1826](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1826)) ([c197ade](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c197adeb101296f4a3a9e7d621d4c43b538a6096))


### Chores

* fold next into main ([7a75297](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7a752974538671b216a88e8cfbf59e6fae976b6f))

## [12.8.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v12.7.0...v12.8.0) (2026-12-29)


### Features

* **api:** api update ([#1823](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1823)) ([66a082e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/66a082e753f691d31c504cf4b4bd15525adac401))


### Chores

* fold next into main ([82f86dc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/82f86dc14efa33faee37edbe1bbdca06ff63372e))

## [12.7.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v12.6.0...v12.7.0) (2026-12-29)


### Features

* **api:** api update ([#1820](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1820)) ([713dfad](https://github.com/roarkhq/sdk-roark-analytics-node/commit/713dfade6a4236392070972228f974eb0c0a666d))


### Chores

* fold next into main ([d57ddad](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d57ddada6c041de3e1c510004abbdb1d35090499))

## [12.6.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v12.5.0...v12.6.0) (2026-12-29)


### Features

* **api:** api update ([#1817](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1817)) ([ef1d1db](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ef1d1db1f08ccefc525d20ba2858eba9a975b4b0))


### Chores

* fold next into main ([9196b5a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9196b5a3f6b43df8cf5161cd5511b1be78607333))

## [12.5.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v12.4.0...v12.5.0) (2026-12-29)


### Features

* **api:** api update ([#1814](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1814)) ([7dc74f3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7dc74f3940f9d1d3729b9dae72519d84f0e37f59))


### Chores

* fold next into main ([24df478](https://github.com/roarkhq/sdk-roark-analytics-node/commit/24df4780734e031e09d98d5823466e35c9214757))

## [12.4.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v12.3.0...v12.4.0) (2026-12-29)


### Features

* **api:** api update ([#1811](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1811)) ([cbfca77](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cbfca77962821d04d459d0f78f37bb9db69c52c6))


### Chores

* fold next into main ([a8ec4f2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a8ec4f232b38dec572268d06a66179efbeedf720))

## [12.3.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v12.2.0...v12.3.0) (2026-12-28)


### Features

* **api:** api update ([#1808](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1808)) ([70829a4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/70829a483699e98a603259b7d44dd99f238a5db5))


### Chores

* fold next into main ([d6f5117](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d6f5117e20922b3259bdf38429be015e61c7b011))

## [12.2.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v12.1.0...v12.2.0) (2026-12-28)


### Features

* **api:** api update ([#1805](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1805)) ([e2110af](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e2110af0bc8b2336413d3357e27dd5a84a37e16a))


### Chores

* fold next into main ([6c87661](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6c876615f678c6c7da33a4afc47b55d1cb6d02b6))

## [12.1.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v12.0.0...v12.1.0) (2026-12-28)


### Features

* **api:** api update ([#1802](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1802)) ([e5cb09a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e5cb09a7016c2e20271620a78373d0d5e8497d54))


### Chores

* fold next into main ([9479d06](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9479d06f60522f4303ff31175ce0dc73049934c8))

## [12.0.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.49.0...v12.0.0) (2026-12-28)


### ⚠ BREAKING CHANGES

* **api:** agent.build is removed; use agent.create with provider "roark". When starting an agent conversation, check data.channel === "web" before reading data.web.

### Features

* **api:** api update ([#1799](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1799)) ([4c5d51e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4c5d51eda4aea98115d268e3fbc169423f42a45b))


### Chores

* fold next into main ([f80c82e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f80c82e5e0144ff9f4182a5f44841f21c0077f98))

## [11.49.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.48.0...v11.49.0) (2026-12-25)


### Features

* **api:** api update ([#1796](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1796)) ([9731da1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9731da1a8cf067b79ba45415140c2dc58636e716))


### Chores

* fold next into main ([7abeeb7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7abeeb7fd5c2e529d847f49719afecb9c25feec8))

## [11.48.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.47.0...v11.48.0) (2026-12-23)


### Features

* **api:** api update ([#1793](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1793)) ([a2635f2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a2635f21db8b21caaf917ad0eb25732c0b4cb9c3))


### Chores

* fold next into main ([cc8bb30](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cc8bb303629ec3fcccf4ea7c94b616fdd8fa424a))

## [11.47.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.46.0...v11.47.0) (2026-12-23)


### Features

* **api:** api update ([#1790](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1790)) ([08d8b56](https://github.com/roarkhq/sdk-roark-analytics-node/commit/08d8b566b33bbd58f2321be305b1d6d88e1eb42d))


### Chores

* fold next into main ([52cdac6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/52cdac6ac5f13eb03de2ce93255a6d1498aed61c))

## [11.46.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.45.0...v11.46.0) (2026-12-23)


### Features

* **api:** api update ([#1787](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1787)) ([dd0e257](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dd0e257f659eff277ff09d07b4f35d7e7067de94))


### Chores

* fold next into main ([e83e155](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e83e1559ea348d5436e2a90bfec47a2e3874c673))

## [11.45.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.44.0...v11.45.0) (2026-12-23)


### Features

* **api:** api update ([#1784](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1784)) ([8da14be](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8da14be5e88ea9cc8dde49f1b37b8ff28f31fc24))


### Chores

* fold next into main ([7714fb2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7714fb23520c91351da382c297530ad8a1852aa7))

## [11.44.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.43.0...v11.44.0) (2026-12-23)


### Features

* **api:** api update ([#1781](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1781)) ([0afd75b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0afd75b8d76fb43fa794cc7bb6b39f5eaa5991d8))


### Chores

* fold next into main ([8a1f5d9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8a1f5d93c2d7cb1893757df4b34dc97af08f31cb))

## [11.43.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.42.0...v11.43.0) (2026-12-23)


### Features

* **api:** api update ([#1778](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1778)) ([b43fc6a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b43fc6a8726bf6ef13808dec83182f4fc10b6916))


### Chores

* fold next into main ([7fae79c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7fae79c9de144f137f025c2767c5d3f618d8126b))

## [11.42.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.41.0...v11.42.0) (2026-12-22)


### Features

* **api:** api update ([#1775](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1775)) ([ff48d10](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ff48d105eeaedba50e30d39286d697258960906b))


### Chores

* fold next into main ([417be48](https://github.com/roarkhq/sdk-roark-analytics-node/commit/417be48c13124c3353f109faa02e0412f9e76508))

## [11.41.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.40.0...v11.41.0) (2026-12-22)


### Features

* **api:** api update ([#1772](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1772)) ([41fc2b7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/41fc2b76474b72c61e1bc5e50423b4a699e754bc))


### Chores

* fold next into main ([e48c2e2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e48c2e22a716dc9735f22f655bb40d3c2a3ad8f6))

## [11.40.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.39.0...v11.40.0) (2026-12-22)


### Features

* **api:** api update ([#1769](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1769)) ([1a428c4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1a428c4a7589b0427a96822640e89ed625d453b5))


### Chores

* fold next into main ([10eb226](https://github.com/roarkhq/sdk-roark-analytics-node/commit/10eb226fe771e0bd6915761c4aaa50ff9f3fe199))

## [11.39.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.38.0...v11.39.0) (2026-12-21)


### Features

* **api:** api update ([#1766](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1766)) ([fbc3842](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fbc3842a329bcfcc648497c9fec59afdf158c018))


### Chores

* fold next into main ([8d702b0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8d702b0937864ab8a8183e76e48d4a4e261f2db5))

## [11.38.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.37.0...v11.38.0) (2026-12-21)


### Features

* **api:** api update ([#1763](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1763)) ([2e221f5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2e221f55a7dfaeb122181cc9b0a3aad90784e76c))


### Chores

* fold next into main ([87215b8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/87215b8ef4897f7b30b218bc1e0f1f96878a1781))

## [11.37.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.36.0...v11.37.0) (2026-12-21)


### Features

* **api:** api update ([#1760](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1760)) ([fe93e42](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fe93e422e5e8d001837de160b689928b09b14e32))


### Chores

* fold next into main ([ad7a25d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ad7a25de4d8e3a0107ad68f80221143bda77be31))

## [11.36.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.35.0...v11.36.0) (2026-12-21)


### Features

* **api:** api update ([#1757](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1757)) ([7bc7646](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7bc7646eab62b375ab7d50bccf01ab95dd6b09ec))


### Chores

* fold next into main ([7fe9412](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7fe9412c9502407c88841fe55ef00338605bfe38))

## [11.35.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.34.0...v11.35.0) (2026-12-21)


### Features

* **api:** api update ([#1754](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1754)) ([d3afc6f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d3afc6fa7908eaf14b2394de5b572a59e96515c9))


### Chores

* fold next into main ([78bc166](https://github.com/roarkhq/sdk-roark-analytics-node/commit/78bc1666d68d464e675d7b28f1548382317679f7))

## [11.34.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.33.0...v11.34.0) (2026-12-20)


### Features

* **api:** api update ([#1751](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1751)) ([7a80146](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7a8014694cd25e578dd55ad5d094146debe00931))


### Chores

* fold next into main ([c5da65d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c5da65d878abb1607b2b5d91a80d7131078fa5f5))

## [11.33.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.32.0...v11.33.0) (2026-12-20)


### Features

* **api:** api update ([#1748](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1748)) ([172f6fa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/172f6fa23f2b73b5afa350b736bb558f0c4763ff))


### Chores

* fold next into main ([eaf6747](https://github.com/roarkhq/sdk-roark-analytics-node/commit/eaf67475ac64f9f77b589432e38b7e64a34d134c))

## [11.32.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.31.0...v11.32.0) (2026-12-20)


### Features

* **api:** api update ([#1745](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1745)) ([b2ea19f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b2ea19fe8fc3324a4df455e351cc46f2d6b3c5b1))


### Chores

* fold next into main ([7e981c2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7e981c27be2a707487bde501be17104ca5ec4e58))

## [11.31.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.30.0...v11.31.0) (2026-12-20)


### Features

* **api:** api update ([#1742](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1742)) ([9072736](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9072736fae9d22553377188130a2f34bfc2d3f2d))


### Chores

* fold next into main ([a1fa542](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a1fa542e39adbc6f9d0a58fcbe2b5030ffd0bf3d))

## [11.30.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.29.0...v11.30.0) (2026-12-20)


### Features

* **api:** api update ([#1739](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1739)) ([a5bdf1f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a5bdf1fd6416a6633b01fb57148eaa2ca7f51892))


### Chores

* fold next into main ([e03a68b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e03a68bab900a0ffb16f4e93afe64e168a19c20b))

## [11.29.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.28.0...v11.29.0) (2026-12-19)


### Features

* **api:** api update ([#1736](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1736)) ([7145b02](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7145b02cc26ef02427eba73205344a4751aec2a6))


### Chores

* fold next into main ([25c45f0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/25c45f0d16ed355dffd8509cbf8d52f25a91a486))

## [11.28.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.27.0...v11.28.0) (2026-12-19)


### Features

* **api:** api update ([#1733](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1733)) ([df0e54a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/df0e54a629131e9e14f29d8cd346cf4e8e8687c9))


### Chores

* fold next into main ([cff95b6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cff95b6436edeb3b70eaff75401d5336bd9a513f))

## [11.27.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.26.0...v11.27.0) (2026-12-18)


### Features

* **api:** api update ([#1730](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1730)) ([6b5b8db](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6b5b8dbe73ebae89d4eafad011195d6c9fb629b0))


### Chores

* fold next into main ([fa06572](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fa06572674e3b03ea9f74cfee49209a7064e8cb3))

## [11.26.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.25.0...v11.26.0) (2026-12-18)


### Features

* **api:** api update ([#1727](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1727)) ([9a42cb8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9a42cb878bd79f93a71f9b3d5c864e54090ec07a))


### Chores

* fold next into main ([cef677d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cef677ddd57878e76ca6e54fbd502d405570ca6d))

## [11.25.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.24.0...v11.25.0) (2026-12-18)


### Features

* **api:** api update ([#1724](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1724)) ([813f06c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/813f06c58a6da1343f5d735d6920df9948a7c0bf))


### Chores

* fold next into main ([124053d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/124053d7dc2e874a604ea524eadacadae93e1b14))

## [11.24.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.23.0...v11.24.0) (2026-12-18)


### Features

* **api:** api update ([#1721](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1721)) ([b932e68](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b932e6881a170934c2d6b38b2602917477d63749))


### Chores

* fold next into main ([8a736da](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8a736da976db019cdfaa4c4c383feafbc1fe624e))

## [11.23.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.22.0...v11.23.0) (2026-12-18)


### Features

* **api:** api update ([#1718](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1718)) ([095c245](https://github.com/roarkhq/sdk-roark-analytics-node/commit/095c245f3928083eeb05f63a9c34a5afea68e346))


### Chores

* fold next into main ([645be23](https://github.com/roarkhq/sdk-roark-analytics-node/commit/645be2301a0e7ba430fe81c41f5abf7661beeea5))

## [11.22.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.21.0...v11.22.0) (2026-12-18)


### Features

* **api:** api update ([#1715](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1715)) ([5446205](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5446205db27cb6ac12af2a7ea03caf1b5c910dcd))


### Chores

* fold next into main ([b302baf](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b302bafeb3df56e15a7e96b7dcc2bbef6179b951))

## [11.21.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.20.0...v11.21.0) (2026-12-18)


### Features

* **api:** api update ([#1712](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1712)) ([193a2fc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/193a2fc7785229db36ea1df53ca68a24e99d16ee))


### Chores

* fold next into main ([e2ac955](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e2ac95506992aba315eda6fb21896f7e1694fcec))

## [11.20.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.19.0...v11.20.0) (2026-12-18)


### Features

* **api:** api update ([#1709](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1709)) ([301932e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/301932eed575f73e5e2ecf855a8a542c9135d12b))


### Chores

* fold next into main ([388645e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/388645e09841e9d6cf84d76b320af03a9f464734))

## [11.19.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.18.0...v11.19.0) (2026-12-18)


### Features

* **api:** api update ([#1706](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1706)) ([647f998](https://github.com/roarkhq/sdk-roark-analytics-node/commit/647f998ac02779470d47981607b0e9152a396ba1))


### Chores

* fold next into main ([33b15fd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/33b15fd1846330b157ecc0fe78d84c363582c513))

## [11.18.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.17.0...v11.18.0) (2026-12-18)


### Features

* **api:** api update ([#1703](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1703)) ([188ac17](https://github.com/roarkhq/sdk-roark-analytics-node/commit/188ac1796e13cc45545e280764bc4103e36d3142))


### Chores

* fold next into main ([debddb6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/debddb622c45e893837951ff2f088a5837624f9a))

## [11.17.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.16.0...v11.17.0) (2026-12-18)


### Features

* **api:** api update ([#1700](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1700)) ([393997f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/393997f298bcfe4997bb2528dad838ef2f4f1585))


### Chores

* fold next into main ([567e6f8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/567e6f8ff7df0d941bf28841c821cec83cf0b32e))

## [11.16.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.15.0...v11.16.0) (2026-12-18)


### Features

* **api:** api update ([#1697](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1697)) ([edff1ac](https://github.com/roarkhq/sdk-roark-analytics-node/commit/edff1ac4aafe2e97a40c011685b1adc237f66a5f))


### Chores

* fold next into main ([d8ce31a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d8ce31a0e9fa29d0c88ef4ea523be88b963eae98))

## [11.15.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.14.0...v11.15.0) (2026-12-18)


### Features

* **api:** api update ([#1694](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1694)) ([a6a71b2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a6a71b2e529aee6a23b577fdec94b219d8458e55))


### Chores

* fold next into main ([4db2962](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4db2962144c174d99a8f37826cb307b4f5f437fc))

## [11.14.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.13.0...v11.14.0) (2026-12-18)


### Features

* **api:** api update ([#1691](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1691)) ([24ed622](https://github.com/roarkhq/sdk-roark-analytics-node/commit/24ed622a8b298ed8c007e30fb4f03fe628d6a2fb))


### Chores

* fold next into main ([6cfef3c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6cfef3c64d6d3846f083150fb68964d510f5666b))

## [11.13.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.12.0...v11.13.0) (2026-12-18)


### Features

* **api:** api update ([#1688](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1688)) ([4915be4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4915be4f907e3d9eb52e2bcdb5f4269631891a27))


### Chores

* fold next into main ([1fd856a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1fd856adc2a1739e2016d0ae71c3b81a5a1c9fe0))

## [11.12.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.11.0...v11.12.0) (2026-12-18)


### Features

* **api:** api update ([#1685](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1685)) ([eb94df1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/eb94df12f85eea6c421d515e21eed68f48de2cd5))


### Chores

* fold next into main ([dc5731b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dc5731b2c982b56bcdc505f884535d7faf9cf820))

## [11.11.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.10.0...v11.11.0) (2026-12-18)


### Features

* **api:** api update ([#1682](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1682)) ([b9b9867](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b9b9867dbfc3d79ef7e1c2bda9fb16acce6f285a))


### Chores

* fold next into main ([ce6be07](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ce6be0758151a9c72c79b1f4f5cb750b26105d48))

## [11.10.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.9.0...v11.10.0) (2026-12-18)


### Features

* **api:** api update ([#1679](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1679)) ([5aba4c5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5aba4c50f54e796d5cb0c5f05277e75f5d85b5d6))


### Chores

* fold next into main ([1a8fd4d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1a8fd4d1ac86468b0c005d2c198c286685b6bdb1))

## [11.9.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.8.0...v11.9.0) (2026-12-18)


### Features

* **api:** api update ([#1676](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1676)) ([e405a3f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e405a3f32185b823f0a0c2b27131ab9834f709fc))


### Chores

* fold next into main ([90cfe11](https://github.com/roarkhq/sdk-roark-analytics-node/commit/90cfe119eab30ebc85ba0cea7a5ab554e56b121f))

## [11.8.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.7.0...v11.8.0) (2026-12-17)


### Features

* **api:** api update ([#1673](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1673)) ([3248a83](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3248a830aab2da336c815ac0eb1a96bcc3d84b13))


### Chores

* fold next into main ([e2db251](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e2db251c5f8ae226d4a1b8948a858eaf052d4151))

## [11.7.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.6.0...v11.7.0) (2026-12-17)


### Features

* **api:** api update ([#1670](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1670)) ([b0eea32](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b0eea3248f85d6062a61e0750bf26f45baed2446))


### Chores

* fold next into main ([f6c96d8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f6c96d8d555899ec8d5ee8d1dfbe469303c09d02))

## [11.6.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.5.0...v11.6.0) (2026-12-17)


### Features

* **api:** api update ([#1667](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1667)) ([954cc03](https://github.com/roarkhq/sdk-roark-analytics-node/commit/954cc038c12f4e0e65c8d15255b282a4adb65055))


### Chores

* fold next into main ([4914d6e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4914d6e08ce488df66dbe5c802e854804092aa98))

## [11.5.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.4.0...v11.5.0) (2026-12-17)


### Features

* **api:** api update ([#1664](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1664)) ([5c6f167](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5c6f167ec4670c9b72bbb06584eef62f69098ea5))


### Chores

* fold next into main ([978497f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/978497f52ac992108e78ecd04891797a14877936))

## [11.4.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.3.0...v11.4.0) (2026-12-17)


### Features

* **api:** api update ([#1661](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1661)) ([a9b562a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a9b562aea70abfc0b9b40ac895b6831693c1db4c))


### Chores

* fold next into main ([b490102](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b490102703de36c7a330907725832c486104b69b))

## [11.3.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.2.0...v11.3.0) (2026-12-17)


### Features

* **api:** api update ([#1658](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1658)) ([ee43359](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ee43359b25a389d9436bcc7cdb2adf73b56b69f6))


### Chores

* fold next into main ([da90999](https://github.com/roarkhq/sdk-roark-analytics-node/commit/da90999537d4f6b50e4410b5748ef03f981efb52))

## [11.2.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.1.0...v11.2.0) (2026-12-17)


### Features

* **api:** api update ([#1655](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1655)) ([ecbb688](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ecbb688fbab67c8ffcb116422549467404c81931))


### Chores

* fold next into main ([1af7a98](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1af7a98267db86e31795115e5aa56c3060bb3abb))

## [11.1.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v11.0.0...v11.1.0) (2026-12-17)


### Features

* **api:** api update ([#1652](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1652)) ([1e0866a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1e0866abbade2d167332df26559fea26d0c83380))


### Chores

* fold next into main ([4bf4359](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4bf435900699875b94e639188fc796b43826b838))

## [11.0.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.25.0...v11.0.0) (2026-12-17)


### ⚠ BREAKING CHANGES

* **api:** removes types from the public surface.

### Features

* **api:** api update ([#1649](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1649)) ([91c169d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/91c169df0bd6151b12608d877ee038a7b0629c6b))


### Chores

* fold next into main ([c0166d6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c0166d6c91d191a457289902f51a5b71cceaa3cc))

## [10.25.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.24.0...v10.25.0) (2026-12-10)


### Features

* **api:** api update ([#1646](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1646)) ([f2684b0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f2684b0a758d3a9f1b779c114fa23d6d858f374b))


### Chores

* fold next into main ([8adb272](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8adb2722d9f2c07a7b25339b5e41c8198f5be2d1))

## [10.24.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.23.0...v10.24.0) (2026-12-10)


### Features

* **api:** api update ([#1643](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1643)) ([5f74230](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5f74230c277a3a260b60469dfd98510b847c8949))


### Chores

* fold next into main ([df5552d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/df5552d855bd341451e4dda8f3b768a188ffe5a4))

## [10.23.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.22.0...v10.23.0) (2026-12-10)


### Features

* **api:** api update ([#1640](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1640)) ([fcd17a5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fcd17a513404a673f53c94803316596a20b0e2be))


### Chores

* fold next into main ([4620cc3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4620cc33433ace56328b4f258a1ff22ef886856c))

## [10.22.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.21.0...v10.22.0) (2026-12-10)


### Features

* **api:** api update ([#1637](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1637)) ([a93cf80](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a93cf806204b603c12ce6d2a650f8849720bc0d8))


### Chores

* fold next into main ([a91510b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a91510bc7e772cfc9b3d323d0f864a50c0d73a5e))

## [10.21.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.20.0...v10.21.0) (2026-12-10)


### Features

* **api:** api update ([#1634](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1634)) ([7effd23](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7effd2388abda363e4f9bf191011f838ceb0c180))


### Chores

* fold next into main ([8edd457](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8edd45756e9e7a9f6a0a074f372eec1e269381ba))

## [10.20.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.19.0...v10.20.0) (2026-12-10)


### Features

* **api:** api update ([#1631](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1631)) ([9c088aa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9c088aa1a8c655cc600758fbffc3a6a0456de0ab))


### Chores

* fold next into main ([8b077b5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8b077b5f209132a0fa91e916543e0f3b6803a4cd))

## [10.19.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.18.0...v10.19.0) (2026-12-10)


### Features

* **api:** api update ([#1628](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1628)) ([80889b2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/80889b2ae7caebd9dbe116add1e81637ae62f4b0))


### Chores

* fold next into main ([448fe9f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/448fe9fbed8b46f83081027047059bb463d9103e))

## [10.18.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.17.0...v10.18.0) (2026-12-09)


### Features

* **api:** api update ([#1625](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1625)) ([3548582](https://github.com/roarkhq/sdk-roark-analytics-node/commit/354858266305d21c6c96174420d224129e1feed1))


### Chores

* fold next into main ([60e5ef6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/60e5ef6e1e66522642767fa7f2c46ef8498192df))

## [10.17.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.16.0...v10.17.0) (2026-12-09)


### Features

* **api:** api update ([#1622](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1622)) ([922fdd9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/922fdd96a7a6725ed816316d2a0ae41bf0a5c560))


### Chores

* fold next into main ([e7f0144](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e7f0144347bb156a7092538a32f00f8b559973c6))

## [10.16.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.15.0...v10.16.0) (2026-12-09)


### Features

* **api:** api update ([#1619](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1619)) ([3edef1e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3edef1e765a9f6421b7d82e7e3ac0497da063487))


### Chores

* fold next into main ([d54dda7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d54dda7e2f16f41e4034c2ed419739c41fe7e8d2))

## [10.15.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.14.0...v10.15.0) (2026-12-08)


### Features

* **api:** api update ([#1616](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1616)) ([2d86af3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2d86af3b844b7b04a996085152b1a6e522a3b56e))


### Chores

* fold next into main ([9b5cfcc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9b5cfcc9edc957e394556ac9f588f9d5ce7631aa))

## [10.14.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.13.0...v10.14.0) (2026-12-08)


### Features

* **api:** api update ([#1613](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1613)) ([e2fcd8d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e2fcd8d60fb4acbbbbb01a05ebef43ff12e9c531))


### Chores

* fold next into main ([d30a865](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d30a8652e91858ebf333b1377bee1461469c6d6a))

## [10.13.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.12.0...v10.13.0) (2026-12-08)


### Features

* **api:** api update ([#1610](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1610)) ([6eb0d25](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6eb0d253034886d9b777d62997f975de717c59e7))


### Chores

* fold next into main ([d8ec482](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d8ec482763c3376536d9d445d9501cedd75a10cc))

## [10.12.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.11.0...v10.12.0) (2026-12-08)


### Features

* **api:** api update ([#1607](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1607)) ([f95e39a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f95e39ab9fd26e16d0e020e6f848f391c6dff810))


### Chores

* fold next into main ([f6735bd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f6735bdd06b46b0889812f0e19313086efddd2b5))

## [10.11.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.10.0...v10.11.0) (2026-12-07)


### Features

* **api:** api update ([#1604](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1604)) ([39113af](https://github.com/roarkhq/sdk-roark-analytics-node/commit/39113afa84fcb56940c82b0ddc913723f449c029))


### Chores

* fold next into main ([09b83e8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/09b83e890bdc0dfa013bf39c52897a7512efaef6))

## [10.10.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.9.0...v10.10.0) (2026-12-07)


### Features

* **api:** api update ([#1601](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1601)) ([8177425](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8177425f662469625d432a5699cd59481f17f18a))


### Chores

* fold next into main ([ab1a0ec](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ab1a0ec05fe67c075bac14073e17fd747c6229e3))

## [10.9.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.8.0...v10.9.0) (2026-12-07)


### Features

* **api:** api update ([#1598](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1598)) ([27c0623](https://github.com/roarkhq/sdk-roark-analytics-node/commit/27c062384d248d1366f92a6c1479733d43d5d7b7))


### Chores

* fold next into main ([242baf9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/242baf918d11b98b685c2e03e203309cbccaf55f))

## [10.8.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.7.0...v10.8.0) (2026-12-07)


### Features

* **api:** api update ([#1595](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1595)) ([7e122c9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7e122c96331d28b5e85d8a11b22bf84280fbdbe4))


### Chores

* fold next into main ([8ee123f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8ee123f5050bae25f785828bb320a58ef2d389f1))

## [10.7.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.6.0...v10.7.0) (2026-12-07)


### Features

* **api:** api update ([#1592](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1592)) ([21afa11](https://github.com/roarkhq/sdk-roark-analytics-node/commit/21afa11d87d3acf064fc3e1f004ecef92a77f4e3))


### Chores

* fold next into main ([61d65b1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/61d65b1c80001f1df34501afe15a8930e80fcf00))

## [10.6.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.5.0...v10.6.0) (2026-12-07)


### Features

* **api:** api update ([#1589](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1589)) ([6b5f70d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6b5f70d916fc09d969cee10941276d9dc3b9a617))


### Chores

* fold next into main ([9f62616](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9f626166724dc3c9c880ceff7afedf8df9e3ad5f))

## [10.5.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.4.0...v10.5.0) (2026-12-05)


### Features

* **api:** api update ([#1586](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1586)) ([a1bba1a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a1bba1aedb98ed5b188200c10df8052e9c23e433))


### Chores

* fold next into main ([1b7dd5a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1b7dd5a87e42d72a135fb1283fa29333633dcb46))

## [10.4.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.3.0...v10.4.0) (2026-12-04)


### Features

* **api:** api update ([#1583](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1583)) ([fd4dd06](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fd4dd0683c548152c80642452d4500cf6e273847))


### Chores

* fold next into main ([2b2ee88](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2b2ee888315f36f9a6a1791b0a5b6ad0b61231b2))

## [10.3.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.2.0...v10.3.0) (2026-12-04)


### Features

* **api:** api update ([#1580](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1580)) ([a277609](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a2776092d9922e902508fc9e4e7d0dba93ad8ce8))


### Chores

* fold next into main ([915d59f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/915d59f92ba01ef7f7a3193234ce7a5f21fa3ac7))

## [10.2.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.1.0...v10.2.0) (2026-12-04)


### Features

* **api:** api update ([#1577](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1577)) ([46a763a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/46a763ad8c222f4387fb25508229df56d62d0b13))


### Chores

* fold next into main ([269a516](https://github.com/roarkhq/sdk-roark-analytics-node/commit/269a5165b3f61931c101c1bb5cbcc79a5da3bc65))

## [10.1.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v10.0.0...v10.1.0) (2026-12-04)


### Features

* **api:** api update ([#1574](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1574)) ([0c6593f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0c6593ff6c9bb074566d90ba6a3b1eb356e02e13))


### Chores

* fold next into main ([3f93b63](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3f93b631c4d75aa9b2bd34f76d89542c07dddb0a))

## [10.0.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.37.0...v10.0.0) (2026-12-03)


### ⚠ BREAKING CHANGES

* **api:** removes types from the public surface.

### Features

* **api:** api update ([#1571](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1571)) ([3db14ad](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3db14aded7a57125e5beb221b9dec77ab4effd17))


### Chores

* fold next into main ([b233154](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b23315492b22e3033cfb26581a638e8f753175c7))

## [9.37.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.36.0...v9.37.0) (2026-12-02)


### Features

* **api:** api update ([#1568](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1568)) ([52eef15](https://github.com/roarkhq/sdk-roark-analytics-node/commit/52eef15b6efeca0c4efee3cde48cc242dd7b2593))


### Chores

* fold next into main ([cb91935](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cb91935b9301397f47a7666c8b2c21fa17ca545e))

## [9.36.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.35.0...v9.36.0) (2026-12-02)


### Features

* **api:** api update ([#1565](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1565)) ([cebc02e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cebc02eb1118946f9446637e56608e4ea5e34dad))


### Chores

* fold next into main ([7ab6411](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7ab6411f53c4a493670d416a68be96c7e2c43650))

## [9.35.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.34.0...v9.35.0) (2026-12-02)


### Features

* **api:** api update ([#1562](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1562)) ([ade8f51](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ade8f51f8cda5973355c9bf335d830333b098ee5))


### Chores

* fold next into main ([966e787](https://github.com/roarkhq/sdk-roark-analytics-node/commit/966e7877a93a3cea126530d9ad549fea8b8428a2))

## [9.34.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.33.0...v9.34.0) (2026-12-02)


### Features

* **api:** api update ([#1559](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1559)) ([557ac20](https://github.com/roarkhq/sdk-roark-analytics-node/commit/557ac20ac06df85f10241cb6027202e2d3a47e20))


### Chores

* fold next into main ([b9a05e0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b9a05e08e64df3f0d928acc4506536e60d335c17))

## [9.33.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.32.0...v9.33.0) (2026-12-01)


### Features

* **api:** api update ([#1556](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1556)) ([a6d1544](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a6d1544c4a824a664b7152d3a4bdc3b474fef836))


### Chores

* fold next into main ([903d408](https://github.com/roarkhq/sdk-roark-analytics-node/commit/903d408e209049e593fa6e1acfc364ea6e13ac7d))

## [9.32.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.31.0...v9.32.0) (2026-12-01)


### Features

* **api:** api update ([#1553](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1553)) ([d132e21](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d132e21cd48c1142e27d16515374463320cd9c65))


### Chores

* fold next into main ([b9469c1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b9469c1f258194f48fd19318940e18b71ce4abfd))

## [9.31.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.30.0...v9.31.0) (2026-12-01)


### Features

* **api:** api update ([#1550](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1550)) ([fa81d13](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fa81d13b838330c86135f28ac6b88c734eff4f3e))


### Chores

* fold next into main ([ca1b5ae](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ca1b5ae8c2772de2b72de5a2c4a744bf1e1f0ee0))

## [9.30.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.29.0...v9.30.0) (2026-12-01)


### Features

* **api:** api update ([#1545](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1545)) ([f466062](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f466062f55e04de5def1d0c5d136d256e12efec1))


### Chores

* fold next into main ([448a5ee](https://github.com/roarkhq/sdk-roark-analytics-node/commit/448a5eec29dc15bbd161e94a3dd5e935a5e116c2))

## [9.29.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.28.0...v9.29.0) (2026-11-30)


### Features

* **api:** api update ([#1542](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1542)) ([41f6f7c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/41f6f7cb82b91df434c0bf9cad0c16582fecd2b9))


### Chores

* fold next into main ([c664cd7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c664cd7695d7fb1f4054b865d1155d5038763fca))

## [9.28.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.27.0...v9.28.0) (2026-11-30)


### Features

* **api:** api update ([#1539](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1539)) ([4b2bc18](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4b2bc184befb4b144c191b784c027d9887acb255))


### Chores

* fold next into main ([48bb0fe](https://github.com/roarkhq/sdk-roark-analytics-node/commit/48bb0fe90561cfb11ad71dce4b09497a151891d5))

## [9.27.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.26.0...v9.27.0) (2026-11-27)


### Features

* **api:** api update ([#1536](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1536)) ([6f8c160](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6f8c160c1152f7ad5197b00a29ff38c83a195a56))


### Chores

* fold next into main ([95b6875](https://github.com/roarkhq/sdk-roark-analytics-node/commit/95b6875d978a847f395933d3c5e37fba62948627))

## [9.26.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.25.0...v9.26.0) (2026-11-27)


### Features

* **api:** api update ([#1533](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1533)) ([6f54163](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6f541638b0409d9dd626438c7828642e3ff2b7a7))


### Chores

* fold next into main ([62d0e6f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/62d0e6f3e10a857bcd124c773cb921f38ab8c039))

## [9.25.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.24.0...v9.25.0) (2026-11-26)


### Features

* **api:** api update ([#1530](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1530)) ([8db8a23](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8db8a23dc5b1d29636e25723722b0694d5a6cdf3))


### Chores

* fold next into main ([f16e76d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f16e76ddf582b41dfc642b4122d002e9aa1337b0))

## [9.24.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.23.0...v9.24.0) (2026-11-26)


### Features

* **api:** api update ([#1527](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1527)) ([a240694](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a240694c66f9e0c96b01d03fda55a64a8edfa2a3))


### Chores

* fold next into main ([53dfcb2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/53dfcb2437544db7a92089890c3ce4e7af409abd))

## [9.23.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.22.0...v9.23.0) (2026-11-26)


### Features

* **api:** api update ([#1524](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1524)) ([a9873aa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a9873aa0bc01f07cbbe6f1ee920749d5f0018673))


### Chores

* fold next into main ([79dffa8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/79dffa868eedda52b3c94c5768b14cac5eca7d20))

## [9.22.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.21.0...v9.22.0) (2026-11-26)


### Features

* **api:** api update ([#1521](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1521)) ([054560f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/054560f2a9aefcad29b5d9a4872f77c268c25f0f))


### Chores

* fold next into main ([32e5e5a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/32e5e5abec454c07bcd2e4c8973da856a426a3b3))

## [9.21.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.20.0...v9.21.0) (2026-11-26)


### Features

* **api:** api update ([#1518](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1518)) ([286fdf3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/286fdf3d5c741b3601a794343b150581897cab98))


### Chores

* fold next into main ([647acc9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/647acc952a00630d1a3bfceaddd48be386f6e3e2))

## [9.20.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.19.0...v9.20.0) (2026-11-26)


### Features

* **api:** api update ([#1515](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1515)) ([b179195](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b179195fb73a2ea299c8c623e67918acf97db471))


### Chores

* fold next into main ([f1554b1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f1554b12e1b2f6cb14f46faff99e0b178aac712d))

## [9.19.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.18.0...v9.19.0) (2026-11-25)


### Features

* **api:** api update ([#1512](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1512)) ([bc99a67](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bc99a67993344bfe9771a28e90be13741c0cb883))


### Chores

* fold next into main ([9ddca5e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9ddca5ee323485eb89c6da45e61f2cafb03e7ba2))

## [9.18.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.17.0...v9.18.0) (2026-11-25)


### Features

* **api:** api update ([#1509](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1509)) ([4a47250](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4a47250a1d3f1279da7dbb6e5b0a89495aef673f))


### Chores

* fold next into main ([df1d64e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/df1d64e0d053b64e0ac4bbc37e051f94a9e8b446))

## [9.17.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.16.0...v9.17.0) (2026-11-25)


### Features

* **api:** api update ([#1506](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1506)) ([603fea3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/603fea3b79dfcc1ba8058a5b2145ee3f09d0642d))


### Chores

* fold next into main ([55ea472](https://github.com/roarkhq/sdk-roark-analytics-node/commit/55ea472999bf4f55e3017574373c0984f3c27b69))

## [9.16.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.15.0...v9.16.0) (2026-11-25)


### Features

* **api:** api update ([#1503](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1503)) ([3428e35](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3428e3595195fc077fd05394082b4c201aa680da))


### Chores

* fold next into main ([b0dd1a7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b0dd1a77369f1e707375bd8bdf35d04b7807cdef))

## [9.15.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.14.0...v9.15.0) (2026-11-25)


### Features

* **api:** api update ([#1500](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1500)) ([6b4b106](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6b4b10632c824dc57427c4cb6e5a395de554923f))


### Chores

* fold next into main ([947c5a4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/947c5a44af976bd3861891039922b6ab01c315a3))

## [9.14.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.13.0...v9.14.0) (2026-11-25)


### Features

* **api:** api update ([#1497](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1497)) ([4ad8154](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4ad81544bdce0e386a17b5ae29c840976528cf60))


### Chores

* fold next into main ([895e5a9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/895e5a9e76859c73b183e430413c8e3091faebae))

## [9.13.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.12.0...v9.13.0) (2026-11-25)


### Features

* **api:** api update ([#1494](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1494)) ([69008e8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/69008e8ad282678efaa14512860fb2f819ace2ac))


### Chores

* fold next into main ([4b9fd59](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4b9fd594a9e4fc653a21675b6564bf809776731a))

## [9.12.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.11.0...v9.12.0) (2026-11-24)


### Features

* **api:** api update ([#1491](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1491)) ([eef78fa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/eef78fa61d738d915b9c8030e21480d839a57dd9))


### Chores

* fold next into main ([8752b2c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8752b2c2180c88955d00f422520ce193ee2656ad))

## [9.11.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.10.0...v9.11.0) (2026-11-24)


### Features

* **api:** api update ([#1488](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1488)) ([69c815b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/69c815b0b0d83ecfb5e1236da833af7d57f12ee8))


### Chores

* fold next into main ([295ade0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/295ade0ad399fedd115e1731210aae59b3e7ad96))

## [9.10.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.9.0...v9.10.0) (2026-11-23)


### Features

* **api:** api update ([#1485](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1485)) ([db2d90b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/db2d90b5305c9efebf0c894e111be18c054bf8db))


### Chores

* fold next into main ([73813b9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/73813b93f96774b9e7ca92419e00c11e08b3c973))

## [9.9.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.8.0...v9.9.0) (2026-11-23)


### Features

* **api:** api update ([#1482](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1482)) ([bb6c5c1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bb6c5c1c812df07d86ff9dce55fbeffdd99dd6d0))


### Chores

* fold next into main ([856f19b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/856f19b280cd8bd5f6145a35029766e94d6cfe19))

## [9.8.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.7.0...v9.8.0) (2026-11-19)


### Features

* **api:** api update ([#1479](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1479)) ([4ababc0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4ababc06d969d9bdac17f99dd3c55c5740b99e4d))


### Chores

* fold next into main ([25cd70c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/25cd70c7ae4bc6c9464389b4a50b461089be6403))

## [9.7.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.6.0...v9.7.0) (2026-11-19)


### Features

* **api:** api update ([#1476](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1476)) ([4bc0f76](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4bc0f7647b10a690d4a804e5c82c91f8d211fb11))


### Chores

* fold next into main ([399025c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/399025cdbc069b456181db7ad8f32a918684eac7))

## [9.6.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.5.0...v9.6.0) (2026-11-19)


### Features

* **api:** api update ([#1473](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1473)) ([aecfc5d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/aecfc5dfc1493be4e835a28314ccb74153e311c1))


### Chores

* fold next into main ([7b6df36](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7b6df361fa69e6ae42a37b95f9a8f9527d20128a))

## [9.5.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.4.0...v9.5.0) (2026-11-19)


### Features

* **api:** api update ([#1470](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1470)) ([a906ee7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a906ee767d272d034ae3ddefa25f47e0a27df79e))


### Chores

* fold next into main ([bfd2116](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bfd2116fd6667eb51cc3ca0318573a837ea8196d))

## [9.4.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.3.0...v9.4.0) (2026-11-19)


### Features

* **api:** api update ([#1467](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1467)) ([a964e23](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a964e23ee9bbd6f93f72d4dbe95b0ed9488c8f61))


### Chores

* fold next into main ([f8b4d96](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f8b4d96ef85fea582cbbb49b858aa8468b28c752))

## [9.3.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.2.0...v9.3.0) (2026-11-18)


### Features

* **api:** api update ([#1464](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1464)) ([e8c27ff](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e8c27ffec5fcc0cbcb0cedfb8c12f1c52b5c3091))


### Chores

* fold next into main ([6d776bb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6d776bb457ba8445463e219deb46c88cb546fa90))

## [9.2.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.1.0...v9.2.0) (2026-11-18)


### Features

* **api:** api update ([#1461](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1461)) ([69e6521](https://github.com/roarkhq/sdk-roark-analytics-node/commit/69e6521146bcf98e1a0a352d6d93787884f4609f))


### Chores

* fold next into main ([b31e08e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b31e08ee503b4da18295a3beb516bd00081b40d0))

## [9.1.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v9.0.0...v9.1.0) (2026-11-18)


### Features

* **api:** api update ([#1458](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1458)) ([7020f92](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7020f922f409aeec80f46fa74e9910d7b34e4cc0))


### Chores

* fold next into main ([8da1822](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8da182249dc4d34c78679c343085d4e886f87462))

## [9.0.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v8.0.1...v9.0.0) (2026-11-18)


### ⚠ BREAKING CHANGES

* **api:** removes resources, methods and types from the public surface.

### Features

* **api:** api update ([#1453](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1453)) ([423b241](https://github.com/roarkhq/sdk-roark-analytics-node/commit/423b241297b928781f09dfc135fc93c061add859))


### Chores

* fold next into main ([b303c5d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b303c5dcbf768cc346cfb4b8327619002265cc38))

## [8.0.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v8.0.0...v8.0.1) (2026-11-18)


### Bug Fixes

* **client:** send an Idempotency-Key so retried requests are not repeated ([#1454](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1454)) ([a5b1e0b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a5b1e0b8be344d5c55a26cda1192e7e70d38ff76))

## [8.0.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v7.9.0...v8.0.0) (2026-11-17)


### ⚠ BREAKING CHANGES

* **api:** removes resources, methods and types from the public surface.

### Features

* **api:** api update ([#1450](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1450)) ([6ed4a09](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6ed4a0934db107c0dae9d12a5bb9a9927f708bef))


### Chores

* fold next into main ([03c5249](https://github.com/roarkhq/sdk-roark-analytics-node/commit/03c5249015ce5f765306c69c06494bd446d54929))

## [7.9.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v7.8.0...v7.9.0) (2026-11-08)


### Features

* **api:** api update ([#1447](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1447)) ([0c2c6ae](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0c2c6ae1e59868d1d68b63b4486db56376ebf2c2))


### Chores

* fold next into main ([b4b7227](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b4b7227d2b26766eaa355417e2cc56a0fd019ad4))

## [7.8.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v7.7.0...v7.8.0) (2026-11-08)


### Features

* **api:** api update ([#1444](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1444)) ([a4cbef2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a4cbef2f52f0c0201ab8c9444b092a1121fb1148))


### Chores

* fold next into main ([65ff369](https://github.com/roarkhq/sdk-roark-analytics-node/commit/65ff369a7d4b417648123b8a42394139c98f8c9f))

## [7.7.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v7.6.0...v7.7.0) (2026-11-07)


### Features

* **api:** api update ([#1441](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1441)) ([505f42d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/505f42d020afc150d38df1fc65bb87f730435c70))


### Chores

* fold next into main ([dcf0035](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dcf0035227ed60efa6ecb000211ed33518a0fb2d))

## [7.6.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v7.5.0...v7.6.0) (2026-11-07)


### Features

* **api:** api update ([#1438](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1438)) ([9fbdd0f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9fbdd0faa1c206f122abe1e6159043127ae2e96c))


### Chores

* fold next into main ([6f323f2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6f323f231a0c235ce1423fda425f0640c6f3c519))

## [7.5.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v7.4.0...v7.5.0) (2026-11-06)


### Features

* **api:** api update ([#1435](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1435)) ([c5b06f5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c5b06f5e180118bc3607fa1f6d1a714b11abe7bb))


### Chores

* fold next into main ([0877958](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0877958653dfe6a64a2d30b3f9ce84a3b12243a5))

## [7.4.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v7.3.0...v7.4.0) (2026-11-06)


### Features

* **api:** api update ([#1432](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1432)) ([7913fe8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7913fe8ffb62f9fc80d17d597dc39f936cff43f5))


### Chores

* fold next into main ([ec861a0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ec861a0da1a976a1757985f960986dacbf7397a2))

## [7.3.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v7.2.0...v7.3.0) (2026-11-06)


### Features

* **api:** api update ([#1429](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1429)) ([e3ae95b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e3ae95b9010023252c68b9d78061223a26f16a3f))


### Chores

* fold next into main ([137cd68](https://github.com/roarkhq/sdk-roark-analytics-node/commit/137cd68becb9fa0edae4e7ab429709189e6b6a10))

## [7.2.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v7.1.0...v7.2.0) (2026-11-06)


### Features

* **api:** api update ([#1426](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1426)) ([ffe6ddd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ffe6ddd95ca9632c8c979a225d9f5fa9dfea93c6))


### Chores

* fold next into main ([bf81888](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bf81888ea935cd601343865bd1ff7f849e78e304))

## [7.1.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v7.0.0...v7.1.0) (2026-11-05)


### Features

* **api:** api update ([#1423](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1423)) ([344b188](https://github.com/roarkhq/sdk-roark-analytics-node/commit/344b188db3fc749c3f99d240f7e24aed2258880e))


### Chores

* fold next into main ([fb15b96](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fb15b962debbbcfe1e531e027ae0ea3bb33a6e1a))

## [7.0.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v6.2.0...v7.0.0) (2026-11-05)


### ⚠ BREAKING CHANGES

* **api:** removes types from the public surface.

### Features

* **api:** api update ([#1420](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1420)) ([4eab90c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4eab90cd8965611afcfeb501ea8858a6d0be7d8f))


### Chores

* fold next into main ([54d62bb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/54d62bbf2bfbc4e548e2f97e9b47aad6d861fe0f))

## [6.2.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v6.1.0...v6.2.0) (2026-11-02)


### Features

* **api:** api update ([#1417](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1417)) ([28db4b2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/28db4b227fd43c93dca1d7a83281ad716e4a637d))


### Chores

* fold next into main ([0e5a867](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0e5a86737b40c1d4c4deb09c681bb1b44a1b3e8e))

## [6.1.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v6.0.0...v6.1.0) (2026-11-01)


### Features

* **api:** api update ([#1413](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1413)) ([f6f3e19](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f6f3e192178e6a28e86e02a3dfa4af7a458ebbb4))


### Chores

* fold next into main ([0c81402](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0c8140255672b976c9c6a395bdf15def67824d7b))

## [6.0.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.24.0...v6.0.0) (2026-10-31)


### ⚠ BREAKING CHANGES

* **api:** removes methods and types from the public surface.

### Features

* **api:** api update ([#1410](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1410)) ([b75c472](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b75c4729e9d00e797e053bd1b3a00af8f19fdd59))


### Chores

* fold next into main ([b2d2eed](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b2d2eed2ef9c58b7a7ac0389d2c28590468bad8d))

## [5.24.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.23.0...v5.24.0) (2026-10-28)


### Features

* **api:** api update ([#1407](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1407)) ([28283e8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/28283e8f94accd953e54e92c5eb4ff7014b204ed))


### Chores

* fold next into main ([072de46](https://github.com/roarkhq/sdk-roark-analytics-node/commit/072de4682d6428ee89ec7afa185cbc0fc5031d6d))

## [5.23.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.22.0...v5.23.0) (2026-10-28)


### Features

* **api:** api update ([#1404](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1404)) ([c33d359](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c33d359588e3f2baaca54b71c92f3cc94446f5b4))


### Chores

* fold next into main ([7b3ccfe](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7b3ccfe333f1889c9c67b8c5b6585905e00cacea))

## [5.22.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.21.0...v5.22.0) (2026-10-28)


### Features

* **api:** api update ([#1401](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1401)) ([47387d6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/47387d6af6b7ce78762cb78c52083b122777d8f7))


### Chores

* fold next into main ([cbd78b9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cbd78b91328a541ed7fc1e052e664f325cd62d92))

## [5.21.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.20.0...v5.21.0) (2026-10-28)


### Features

* **api:** api update ([#1398](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1398)) ([a8c9f2d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a8c9f2d9088ee2d7169deff1afd72bea2ecf1045))


### Chores

* fold next into main ([7030fc3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7030fc3e9c17cdde0a9495c08ddbc67665800fdc))

## [5.20.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.19.0...v5.20.0) (2026-10-27)


### Features

* **api:** api update ([#1395](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1395)) ([a396982](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a39698275fabaf6c9ef7a0e1a94e24877b01293d))


### Chores

* fold next into main ([f01557a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f01557a20106bdd82756209d892f17ea5832e4c5))

## [5.19.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.18.0...v5.19.0) (2026-10-27)


### Features

* **api:** api update ([#1392](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1392)) ([9bc82c0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9bc82c0ce03cb24bf2ba2f0ba3d411e1bd6d5b41))


### Chores

* fold next into main ([03c83a7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/03c83a76308098a7b14af03c4de601c9c5d71ae1))

## [5.18.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.17.0...v5.18.0) (2026-10-27)


### Features

* **api:** api update ([#1389](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1389)) ([1b0a93a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1b0a93aaf1f90c177971cb9b09d7df84bd10a5b0))


### Chores

* fold next into main ([54ebeda](https://github.com/roarkhq/sdk-roark-analytics-node/commit/54ebeda9b4aa076dd2633eaffec9c5363be09f44))

## [5.17.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.16.0...v5.17.0) (2026-10-26)


### Features

* **api:** api update ([#1385](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1385)) ([ef7a37c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ef7a37ce1d45d1bae837829bde3ee2214ff632cf))


### Chores

* fold next into main ([d5a3889](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d5a38891d5c19982dabf75787fc1782db178b6d2))

## [5.16.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.15.0...v5.16.0) (2026-10-26)


### Features

* **api:** api update ([#1382](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1382)) ([5150cec](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5150cec62a9014e32c261c01de6722b70a4ff719))


### Chores

* fold next into main ([364892d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/364892d63342a0cc75813c9b5636e1126e2de0f7))

## [5.15.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.14.0...v5.15.0) (2026-10-25)


### Features

* **api:** api update ([#1379](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1379)) ([456d742](https://github.com/roarkhq/sdk-roark-analytics-node/commit/456d7422459971385f1a8598c4ffc7a6f3e83e51))


### Chores

* fold next into main ([adc2409](https://github.com/roarkhq/sdk-roark-analytics-node/commit/adc240955b218c303f70e25a9210f931b112e0f8))

## [5.14.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.13.0...v5.14.0) (2026-10-24)


### Features

* **api:** api update ([#1376](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1376)) ([063eb87](https://github.com/roarkhq/sdk-roark-analytics-node/commit/063eb878de49ddacafbc1e7f58966ad6765efb5e))


### Chores

* fold next into main ([b58fee9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b58fee9c5803434a174306fdc838d4bb85a66999))

## [5.13.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.12.0...v5.13.0) (2026-10-24)


### Features

* **lib:** code-first config authoring (defineAgent/defineTool/defineConfig) ([#1374](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1374)) ([cd8c8ec](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cd8c8ec55e33c795a0917dea47a0327d6df70904))

## [5.12.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.11.0...v5.12.0) (2026-10-22)


### Features

* **api:** api update ([#1371](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1371)) ([959d523](https://github.com/roarkhq/sdk-roark-analytics-node/commit/959d523ccc95513baf58c426983163607fff544f))


### Chores

* fold next into main ([c0af570](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c0af570055cc71d90d5cdaddcc53d2ea08b446a3))

## [5.11.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.10.0...v5.11.0) (2026-10-21)


### Features

* **api:** api update ([#1368](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1368)) ([9dcb47b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9dcb47bc9f02933701367ad4b22923a5d46775e9))


### Chores

* fold next into main ([2640d15](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2640d15cf5b8b4036c2b1b3a43302f9800a02ace))

## [5.10.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.9.0...v5.10.0) (2026-10-21)


### Features

* **api:** api update ([#1365](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1365)) ([ffc88b6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ffc88b69e3ed92b3bb9a2f25a6deed976c96a9a5))


### Chores

* fold next into main ([30e249f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/30e249f88755327ac706484beb3a7037a9e1a8c8))

## [5.9.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.8.0...v5.9.0) (2026-10-21)


### Features

* **api:** api update ([#1360](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1360)) ([1c7aa1a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1c7aa1ae82111832bdea6b8c8f94c611ab59c946))
* **api:** api update ([#1362](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1362)) ([bc752a7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bc752a7fe977bf0ae266db2bc3a8153b776288cb))


### Chores

* fold next into main ([45b0344](https://github.com/roarkhq/sdk-roark-analytics-node/commit/45b0344d4cc91ff0fbfcf2c41078bb0e8354505a))
* fold next into main ([58e64c3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/58e64c37d7df6583d9e8ccea46df3992e2e0db61))

## [5.8.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.7.0...v5.8.0) (2026-10-17)


### Features

* **api:** api update ([#1357](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1357)) ([557173e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/557173e3da958f540f91883b4c523c4ba97fd002))


### Chores

* fold next into main ([735d855](https://github.com/roarkhq/sdk-roark-analytics-node/commit/735d85598a6595bbdf3c7c6dc3dbd9cfbe6d6792))

## [5.7.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.6.0...v5.7.0) (2026-10-17)


### Features

* **api:** api update ([#1354](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1354)) ([a71781b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a71781b6d85856928d24b5d0a01ae6df7a3b3fdf))


### Chores

* fold next into main ([92d944c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/92d944c17e93b00462c5c81cef425a2ca4962ff9))

## [5.6.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.5.0...v5.6.0) (2026-10-16)


### Features

* **api:** api update ([#1351](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1351)) ([106d136](https://github.com/roarkhq/sdk-roark-analytics-node/commit/106d13665f07edf90ff75f783470d5c4f3d657c6))


### Chores

* fold next into main ([80aad39](https://github.com/roarkhq/sdk-roark-analytics-node/commit/80aad396a4a9315ac81dfa533cedb6f30fe88b82))

## [5.5.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.4.0...v5.5.0) (2026-10-15)


### Features

* **api:** api update ([#1348](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1348)) ([33e152a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/33e152af2d42068ecc0459b387cb6359d22a46f1))


### Chores

* fold next into main ([8ddd2ad](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8ddd2ad1be37508bea110ce06b76413f0e4ac963))

## [5.4.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.3.0...v5.4.0) (2026-10-14)


### Features

* **api:** api update ([#1345](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1345)) ([f8ed356](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f8ed356f4fb46ebcc0c8244b7021c9cff39846cf))


### Chores

* fold next into main ([cd43929](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cd439291389f442c3ad07d9bc29df059da9b920a))

## [5.3.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.2.0...v5.3.0) (2026-10-12)


### Features

* **api:** api update ([#1342](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1342)) ([6e82f2f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6e82f2f6aed02b58be9afe07ee8784fe4732068e))


### Chores

* fold next into main ([be4af7b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/be4af7b76bfddf5e6e6ff452d4da45ae50dae2b6))

## [5.2.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.1.0...v5.2.0) (2026-10-11)


### Features

* **api:** api update ([#1339](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1339)) ([e9cf622](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e9cf622b98979d097b4fe6638a8298d4010b94b3))


### Chores

* fold next into main ([f1ff8ce](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f1ff8cec583178c408a07668f4548dfd6f73db3c))

## [5.1.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v5.0.0...v5.1.0) (2026-10-11)


### Features

* **api:** api update ([#1336](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1336)) ([a33aeba](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a33aebae7891c6770528c9b0caeec5a3cce162ee))


### Chores

* fold next into main ([f835074](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f835074d8f22660385a7f3a56dc929d1d74e68f0))

## [5.0.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.23.0...v5.0.0) (2026-10-09)


### ⚠ BREAKING CHANGES

* **api:** removes types from the public surface.

### Features

* **api:** api update ([#1333](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1333)) ([42f9771](https://github.com/roarkhq/sdk-roark-analytics-node/commit/42f97717a898186883ce7687d9173eea6f342ff9))


### Chores

* fold next into main ([c5dbd91](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c5dbd915b59b33fc4ca32c6fd09b0f9571282b37))

## [4.23.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.22.0...v4.23.0) (2026-10-05)


### Features

* **api:** api update ([#1330](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1330)) ([2fc96c6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2fc96c66b44269218553d05512acee09b15ff5bd))


### Chores

* fold next into main ([f763ab5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f763ab5b5a3fdd9d623d6f459e8f442c1f86cfc1))

## [4.22.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.21.0...v4.22.0) (2026-10-03)


### Features

* **api:** api update ([#1327](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1327)) ([36d0d41](https://github.com/roarkhq/sdk-roark-analytics-node/commit/36d0d41522b91d9e145364e717450d4088efeec1))


### Chores

* fold next into main ([4120dc3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4120dc3c79397b60ce98eff9f01ab820daf7b69f))

## [4.21.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.20.0...v4.21.0) (2026-10-02)


### Features

* **api:** api update ([#1324](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1324)) ([7fe302f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7fe302f60a0d0cdf87474a6bc8de6abcd843b422))


### Chores

* fold next into main ([beddbb3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/beddbb3a5a9047b27504e2f6dc1700ad7fb5232a))

## [4.20.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.19.0...v4.20.0) (2026-10-02)


### Features

* **api:** api update ([#1321](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1321)) ([29ecf19](https://github.com/roarkhq/sdk-roark-analytics-node/commit/29ecf19687ff902ca1a64525f079297fcc73e0aa))


### Chores

* fold next into main ([1800e42](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1800e42dc73b043e1debb17a79648c7b02212efd))

## [4.19.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.18.0...v4.19.0) (2026-10-02)


### Features

* **api:** api update ([#1318](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1318)) ([fc0926b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fc0926bb15293825908251c50b0511d19506db38))


### Chores

* fold next into main ([3619b19](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3619b197aa8df8996dd5f446346d371e72906f8a))

## [4.18.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.17.0...v4.18.0) (2026-09-29)


### Features

* **api:** api update ([#1315](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1315)) ([464b391](https://github.com/roarkhq/sdk-roark-analytics-node/commit/464b3913178e705e060c911d059fb5450fbf0e12))


### Chores

* fold next into main ([a477804](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a47780436475f92444d9b325e0354d1fa523a30c))

## [4.17.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.16.0...v4.17.0) (2026-09-29)


### Features

* **api:** api update ([#1311](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1311)) ([05aa90e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/05aa90eecb20c432255b9a75beb065a090729753))


### Chores

* fold next into main ([67114c2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/67114c26fe31fdf807aa7b2c7e09476524268d3d))

## [4.16.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.15.0...v4.16.0) (2026-09-29)


### Features

* **api:** api update ([#1308](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1308)) ([167a70a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/167a70a7a296f328707a631adc85f96d0c774ec6))


### Chores

* fold next into main ([650d459](https://github.com/roarkhq/sdk-roark-analytics-node/commit/650d459519492c9e102cd0408edc965a200b879c))

## [4.15.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.14.0...v4.15.0) (2026-09-29)


### Features

* **client:** a `project` option, sent as X-Roark-Project-Id ([#1306](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1306)) ([48f0df9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/48f0df908540205a259dac8e84e3db53c29e999d))

## [4.14.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.13.0...v4.14.0) (2026-09-29)


### Features

* **api:** api update ([#1303](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1303)) ([dc5a111](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dc5a11131aca85d9dc684b63ffb5402d26f40dc8))


### Chores

* fold next into main ([249dc3d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/249dc3de9cb401bdf409b0245a83eb9671676111))

## [4.13.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.12.0...v4.13.0) (2026-09-28)


### Features

* **api:** api update ([#1300](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1300)) ([8138b2d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8138b2db534ee5f550f2dd15522489c754df3d5f))


### Chores

* fold next into main ([e13691f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e13691f0488a55f0c5e6f7bb16c6d17253a25aa4))

## [4.12.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.11.0...v4.12.0) (2026-09-28)


### Features

* **api:** api update ([#1297](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1297)) ([4fd8935](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4fd89355be2f7b1096b6b0be32502feac6bbc967))


### Chores

* fold next into main ([de008c8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/de008c8b5ce47d68e55d83ed9963236f21de3d65))

## [4.11.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.10.0...v4.11.0) (2026-09-28)


### Features

* **api:** api update ([#1294](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1294)) ([a17cbfe](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a17cbfed392ecd740aa8d9bceece1ab43535144a))


### Chores

* fold next into main ([d780cdf](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d780cdf46b81e07bdc592c5b24d869d8fc8bcd8f))

## [4.10.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.9.0...v4.10.0) (2026-09-25)


### Features

* **api:** api update ([#1291](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1291)) ([c524576](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c5245764d888783b73d002628535689e96a008f0))


### Chores

* fold next into main ([419f32d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/419f32d66f6beeff38375981829aede17fad913d))

## [4.9.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.8.0...v4.9.0) (2026-09-25)


### Features

* **api:** api update ([#1288](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1288)) ([aeae7f9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/aeae7f93af3c6f820cd79a0286d3e4b4c1a037c8))


### Chores

* fold next into main ([4aaa870](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4aaa870f3aa741b365d69ab552a79840ab2891a8))

## [4.8.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.7.0...v4.8.0) (2026-09-24)


### Features

* **api:** api update ([#1285](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1285)) ([4e56723](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4e5672322e455d90275e21d8849ed44c31d8d171))


### Chores

* fold next into main ([c7716ee](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c7716ee449a35f7851160f0b658a16a11beb28fb))

## [4.7.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.6.0...v4.7.0) (2026-09-24)


### Features

* **api:** api update ([#1282](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1282)) ([4aaa849](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4aaa84963ee1485ba5ccb35522dc37d5f969b4c8))


### Chores

* fold next into main ([02b3aa5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/02b3aa5cdb3ab143bf7adaf25494b2168ec68c8d))

## [4.6.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.5.0...v4.6.0) (2026-09-24)


### Features

* **api:** api update ([#1279](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1279)) ([ac26d9b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ac26d9bacba1a1178733f77f3394bddb1ee9ef3a))


### Chores

* fold next into main ([8bf1171](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8bf1171e7f745f0bf6cc168e0498ed830bdb7abd))

## [4.5.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.4.0...v4.5.0) (2026-09-23)


### Features

* **api:** api update ([#1276](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1276)) ([8c34bd6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8c34bd6f46091bfd5b83171bb59333f9c0f0be0e))


### Chores

* fold next into main ([4ad0047](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4ad00477d2c52aac841ac6c10e3382f6cf961198))

## [4.4.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.3.0...v4.4.0) (2026-09-23)


### Features

* **api:** api update ([#1273](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1273)) ([815a919](https://github.com/roarkhq/sdk-roark-analytics-node/commit/815a9193773502957c3e5dd0bf6b75217540aba8))


### Chores

* fold next into main ([bfdc934](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bfdc934da4917dacbabb7f5710593da12668850e))

## [4.3.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.2.0...v4.3.0) (2026-09-23)


### Features

* **api:** api update ([#1270](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1270)) ([0679bbe](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0679bbe6d6776a960eb02eb161f80511126098ce))


### Chores

* fold next into main ([afc5fd6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/afc5fd629498bab523b765ac56615b919d716617))

## [4.2.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.1.0...v4.2.0) (2026-09-23)


### Features

* **api:** api update ([#1267](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1267)) ([6ab886b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6ab886b8a12a18fa4d517f7888f76b4307b65485))


### Chores

* fold next into main ([beaebca](https://github.com/roarkhq/sdk-roark-analytics-node/commit/beaebca40bb3d75c10a1f5d9c2369a592ee223eb))

## [4.1.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v4.0.0...v4.1.0) (2026-09-22)


### Features

* **api:** api update ([#1263](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1263)) ([630cb66](https://github.com/roarkhq/sdk-roark-analytics-node/commit/630cb669e8f3e1a3538f88e36fecd3185c44dbb6))


### Chores

* fold next into main ([a682a14](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a682a1409ff026b2ec82ac218f9c7b5c1bca0a1c))

## [4.0.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.21.0...v4.0.0) (2026-09-21)


### ⚠ BREAKING CHANGES

* **api:** removes resources, methods and types from the public surface.

### Features

* **api:** api update ([#1260](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1260)) ([552c4ab](https://github.com/roarkhq/sdk-roark-analytics-node/commit/552c4abb24b007215c89fcfa4d432f7cc8d9521f))


### Chores

* fold next into main ([bbdb74f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bbdb74f2132f0cd3451f1b473f8175971e2c0208))

## [3.21.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.20.0...v3.21.0) (2026-09-18)


### Features

* **api:** api update ([#1257](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1257)) ([02c0f6d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/02c0f6dd712f9324a418929d02a1437e9491c8e6))


### Chores

* fold next into main ([9ead7bc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9ead7bc9630a3609d9cc02813abca4d18aa300ce))

## [3.20.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.19.0...v3.20.0) (2026-09-17)


### Features

* **api:** api update ([#1254](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1254)) ([b2c1f21](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b2c1f2106049922f52d050117e9257159e9e66dc))


### Chores

* fold next into main ([371c12b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/371c12b2f3ac99f75286a9624e0fa79652482ea5))

## [3.19.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.18.0...v3.19.0) (2026-09-16)


### Features

* **api:** api update ([#1251](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1251)) ([2436ddd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2436ddd058f46dde388ba24399c10844b98be769))


### Chores

* fold next into main ([29e6365](https://github.com/roarkhq/sdk-roark-analytics-node/commit/29e63651b11ed29f91445cc622fc4f14cad64089))

## [3.18.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.17.0...v3.18.0) (2026-09-16)


### Features

* **api:** api update ([#1248](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1248)) ([10d007f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/10d007fb468493f40e00c053d79d8e9130f5820e))


### Chores

* fold next into main ([7081497](https://github.com/roarkhq/sdk-roark-analytics-node/commit/708149727452956ef0ae975cf93e04e7c52a3d37))

## [3.17.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.16.0...v3.17.0) (2026-09-16)


### Features

* **api:** api update ([#1245](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1245)) ([a3d1fb0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a3d1fb05b71528ef4ce9b9f1d4a3b3346924951b))


### Chores

* fold next into main ([7ea3a89](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7ea3a891072a516cc02f62d2ca0080090dac6f36))

## [3.16.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.15.0...v3.16.0) (2026-09-16)


### Features

* **api:** api update ([#1242](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1242)) ([add7abf](https://github.com/roarkhq/sdk-roark-analytics-node/commit/add7abf42e6b813239f630f005ce4d949a5bb64a))


### Chores

* fold next into main ([74799c5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/74799c5ed3cbd34edae7444cc3f670e6122799dd))

## [3.15.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.14.0...v3.15.0) (2026-09-16)


### Features

* **api:** api update ([#1239](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1239)) ([1befcd7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1befcd7c4fdc430ec7db0526aeded3f6eefdef00))


### Chores

* fold next into main ([1a811a5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1a811a593464e5e9eaec94c9e97e567903a9a372))

## [3.14.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.13.0...v3.14.0) (2026-09-15)


### Features

* **api:** api update ([#1236](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1236)) ([afb9bb7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/afb9bb7a809bdc930d008c443952c7af66642886))


### Chores

* fold next into main ([ad76042](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ad76042565f323ba2fe8d11e633dff8b2924b008))

## [3.13.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.12.0...v3.13.0) (2026-09-15)


### Features

* **api:** api update ([#1233](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1233)) ([843a846](https://github.com/roarkhq/sdk-roark-analytics-node/commit/843a84640d6dc1d4069aad03bbf86a7add514080))


### Chores

* fold next into main ([b519fbe](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b519fbe80e0148e6bdd43179e1f33474dacdda6c))

## [3.12.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.11.0...v3.12.0) (2026-09-15)


### Features

* **api:** api update ([#1213](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1213)) ([4561d0f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4561d0f8465ee0c9d851e19739fd4bea78d500a8))
* **api:** api update ([#1214](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1214)) ([b70520c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b70520c656f9ded1ab793ca2df8fac8726da4e71))
* **api:** api update ([#1215](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1215)) ([7ff25ef](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7ff25efd111224cb7590fa2ddb39284e357a72f6))
* **api:** api update ([#1217](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1217)) ([ae212d6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ae212d61ba52d658637bcb2d1b2e34add5b2e0cd))
* **api:** api update ([#1218](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1218)) ([5da1938](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5da19388515306cdf9e11818e1ce0b55c4e98d77))
* **api:** api update ([#1219](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1219)) ([f1ba340](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f1ba340ecb5a2e26d4400653aa2c6853399f6219))
* **api:** api update ([#1223](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1223)) ([c307119](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c307119137bf92f23fbd473da62c8a56010953b3))
* **api:** api update ([#1224](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1224)) ([9ac62d4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9ac62d462f8c68e234191a107a34de3c8dbf891e))
* **api:** api update ([#1225](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1225)) ([3c89b32](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3c89b3272207ac47ff290e14994039a9e9fa64c9))
* **api:** api update ([#1226](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1226)) ([82128fa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/82128fa7275d0b935df32dddbd3f23699d3fd28d))
* **api:** api update ([#1227](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1227)) ([8cf1239](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8cf1239af24b50b5c38b83091240681744308e84))
* **api:** api update ([#1228](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1228)) ([f274e76](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f274e766f892f465dcab897df7d4ab9fb3c5befc))
* **api:** api update ([#1229](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1229)) ([6097174](https://github.com/roarkhq/sdk-roark-analytics-node/commit/60971744e18c7c3d10dca65a2e59b719c001d25c))


### Chores

* fold next into main ([b41a493](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b41a4935c1a49109925c4ec37bd0c23db30908ce))

## [3.11.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.10.0...v3.11.0) (2026-09-08)


### Features

* **api:** api update ([#1210](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1210)) ([2b8be8a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2b8be8a37d9e399a82102bada493091ede6e2ee0))


### Chores

* fold next into main ([e5d82cb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e5d82cb7f065ca44f75bed6faa6947509f279ebe))

## [3.10.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.9.0...v3.10.0) (2026-09-08)


### Features

* **api:** api update ([#1207](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1207)) ([6f1ad5b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6f1ad5b14dfdd54f1ed8790e9f42093178e10b6f))


### Chores

* fold next into main ([f9f3b11](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f9f3b11b9eb1d289ce377888014f11940b617284))

## [3.9.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.8.0...v3.9.0) (2026-09-05)


### Features

* **api:** api update ([#1204](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1204)) ([a99f531](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a99f5318811a43afc91f586dd7998caf484002ea))


### Chores

* fold next into main ([e03ff2a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e03ff2ad7cc6694aa9a3724519e397756399d4de))

## [3.8.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.7.0...v3.8.0) (2026-09-04)


### Features

* **api:** api update ([#1201](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1201)) ([56048b5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/56048b53660375d0d192abc0cdcc4ef0e8ffb3af))


### Chores

* fold next into main ([776c475](https://github.com/roarkhq/sdk-roark-analytics-node/commit/776c47589779729d2471378b9d8ac4ff8f1e5053))

## [3.7.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.6.0...v3.7.0) (2026-09-04)


### Features

* **api:** api update ([#1198](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1198)) ([f4d4822](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f4d48225500d8b57bd1876cc85891631ea16001b))


### Chores

* fold next into main ([5e20867](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5e20867ba26eb2e9274f61b32c3223173f68d440))

## [3.6.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.5.0...v3.6.0) (2026-09-03)


### Features

* **api:** api update ([#1195](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1195)) ([63017bf](https://github.com/roarkhq/sdk-roark-analytics-node/commit/63017bf2d321054b870ac9d6029becda711e1bea))


### Chores

* fold next into main ([d8436b0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d8436b09455d67c24208e74fbbcf1b2806d4d9dc))

## [3.5.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.4.0...v3.5.0) (2026-09-03)


### Features

* **api:** api update ([#1192](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1192)) ([d82c658](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d82c658c7fcfa333c56110967fca5099a618f582))


### Chores

* fold next into main ([749a76b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/749a76ba5b1d6fa8645340c9ebf49d842c78cc06))

## [3.4.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.3.0...v3.4.0) (2026-09-03)


### Features

* **api:** api update ([#1187](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1187)) ([2c47a4c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2c47a4cd639374d6581e611e223258bddd2f0567))


### Chores

* fold next into main ([70c984a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/70c984af82dca0e39d27dbf6bc64918e471f54b2))

## [3.3.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.2.1...v3.3.0) (2026-09-03)


### Features

* **api:** api update ([#1179](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1179)) ([b5bed81](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b5bed818245d5d9755b66d9bddad6e3f3143cd8e))


### Chores

* fold next into main ([ec234f1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ec234f1caf034617e042c16fac1e8c6a39b5d937))

## [3.2.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.2.0...v3.2.1) (2026-08-31)


### Chores

* bring next back in step with main ([8ec09aa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8ec09aa9cf95ac8eee5d70100a383c1cdbd39793))
* **cli:** 0.2.0 ([715fa80](https://github.com/roarkhq/sdk-roark-analytics-node/commit/715fa8045bb93c395fabf956e899919fbae7c9cf))
* **cli:** 0.2.0 ([a7054a5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a7054a5f30a54751c22f9189fc39ba698c7e4b66))
* **cli:** remove packages/cli, now that it has its own repository ([1c98355](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1c9835503abd541db0198db519d51d63a73f80b2))
* **cli:** remove packages/cli, now that it has its own repository ([20b3231](https://github.com/roarkhq/sdk-roark-analytics-node/commit/20b3231a2513d26015b6e2bcf56e568e06c0ffcf))
* fold next into main ([49f2261](https://github.com/roarkhq/sdk-roark-analytics-node/commit/49f22617f3b1269084d6c93fa0e8332dd09626d5))
* **mcp:** remove packages/mcp-server, now that it has its own repository ([d767c06](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d767c060e5f77a913f5926206456ffaa1f4f3194))
* **mcp:** remove packages/mcp-server, now that it has its own repository ([ea25a5a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ea25a5aa5e10bfda2fc34e9fa60a01a563f55757))

## [3.2.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.1.0...v3.2.0) (2026-08-28)


### Features

* **api:** api update ([af05500](https://github.com/roarkhq/sdk-roark-analytics-node/commit/af055009eee6c96740548c8fb7f377e813f3acc9))
* **api:** api update ([2881300](https://github.com/roarkhq/sdk-roark-analytics-node/commit/28813009c24a4fbadca24c844ed7890fd9f1e85d))


### Chores

* exclude the rest of what the SDK does not publish ([12e3726](https://github.com/roarkhq/sdk-roark-analytics-node/commit/12e37264cdb8ba9c566ccd57c1992c696bd1de32))
* fold next into main ([b8e3a90](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b8e3a90fb901962e494771575c7a1b2ca87f87e3))
* keep CLI-only and CI-only commits off the SDK release train ([7747a2b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7747a2b69283f49045fa4c95362569c6d5098e25))
* keep CLI-only and CI-only commits off the SDK release train ([4fe0540](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4fe0540360619daec290a2e28e88f2aee88d5c62))
* sync next with main ([b9e2de2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b9e2de2daf0c5a7137d2afda1485fe011ff96fb0))

## [3.1.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v3.0.0...v3.1.0) (2026-08-26)


### Features

* **api:** api update ([43eaaf5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/43eaaf5a3333b496b1e58734ad569eaa754eb00e))
* **api:** api update ([26b3b90](https://github.com/roarkhq/sdk-roark-analytics-node/commit/26b3b90fed1686da09cfa782047be32b9292fba7))
* **api:** api update ([026410c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/026410c0039df684133e398a9672704b607bf6f9))

## [3.0.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.34.0...v3.0.0) (2026-08-26)


### ⚠ BREAKING CHANGES

* **api:** removes methods or types from the public surface.

### Features

* **api:** api update ([434d696](https://github.com/roarkhq/sdk-roark-analytics-node/commit/434d696417e79f6c565d802d2fa1a779949f3563))
* **cli:** cli update ([e167576](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e16757654224a8bb3207fb8220d0a881b1facac3))
* **cli:** cli update ([783b963](https://github.com/roarkhq/sdk-roark-analytics-node/commit/783b9634118608df2457e48c60c0057ba70839aa))
* **cli:** cli update ([da49963](https://github.com/roarkhq/sdk-roark-analytics-node/commit/da499634a15c5686858b165db2b59abf9bd8b5cd))


### Bug Fixes

* **mcp-server:** bump the server's own version with every release ([4bfc37d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4bfc37ded0bbfc21249991a0f9937cad35e0b6dc))
* **mcp-server:** bump the server's own version with every release ([db16903](https://github.com/roarkhq/sdk-roark-analytics-node/commit/db16903a60e906d5886f9124d13568f38dcbdf4a))


### Chores

* fold next into main ([ad516f5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ad516f54bc238ec91472421b56842825e6923784))


### Documentation

* **cli:** restore the hand-written config diff/apply man pages ([fa61d95](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fa61d9573ff4f72fb1b59e578ab287dba1bd80e5))
* **cli:** restore the hand-written config diff/apply man pages ([6659979](https://github.com/roarkhq/sdk-roark-analytics-node/commit/66599790b8c7e994031f1d0558a1728de60a8af0))

## 2.34.0 (2026-08-25)

Full Changelog: [v2.33.2...v2.34.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.33.2...v2.34.0)

### Features

* **cli:** config diff/apply for config-as-code directories ([#1143](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1143)) ([6f2afca](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6f2afca68b26e251856ea712ffda7399182b8ac1))


### Documentation

* **cli:** accurate man pages for hand-written config diff/apply ([#1147](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1147)) ([3d345a9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3d345a927d329c698dfd466db987a49251de4b91))

## 2.33.2 (2026-08-25)

Full Changelog: [v2.33.1...v2.33.2](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.33.1...v2.33.2)

## 2.33.1 (2026-08-24)

Full Changelog: [v2.33.0...v2.33.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.33.0...v2.33.1)

### Chores

* **cli:** start the CLI at 0.1.0 rather than mirroring the SDK ([1543654](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1543654fec601b6598f06312b3fd0740e247e5e3))

## 2.33.0 (2026-08-24)

Full Changelog: [v2.32.0...v2.33.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.32.0...v2.33.0)

### Features

* **api:** api update ([2d9e51b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2d9e51b1cf610ae45dedb48159ba133af06defe1))
* **api:** api update ([6fb878c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6fb878c301a49c3f13255a87ac0438718ea23c28))
* **cli:** add the roark command line interface ([eff2ebd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/eff2ebd45d275d2ca791d239d47ceeb84909965b))


### Bug Fixes

* **cli:** do not send a stored credential to a base URL a project file chose ([c6c0008](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c6c000865cb9b3fd8ac6d8ee65c0c45bef629a08))
* **cli:** only read stdin when there is something to read from ([0211963](https://github.com/roarkhq/sdk-roark-analytics-node/commit/021196354ad9b275557541fd9ac9c31e1c88ed8e))


### Chores

* **cli:** drop the inert x-release-please-version marker ([2eb53f9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2eb53f97a254e764456bcd49acc8a5a8b9d218cc))


### Styles

* format claude.yml with prettier ([aafc9db](https://github.com/roarkhq/sdk-roark-analytics-node/commit/aafc9db06fe7dde355d52dd4536ec3a031f72ea0))

## 2.32.0 (2026-08-24)

Full Changelog: [v2.31.0...v2.32.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.31.0...v2.32.0)

### Features

* **api:** api update ([4d65815](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4d65815a37e975394e6b06207feb99d018fd5ebb))
* **api:** api update ([13f4dbc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/13f4dbc1f5360c5f0a945e51da3bc6a3056da255))
* **api:** api update ([0fcaedd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0fcaedd5a0a9cc1a7b7997a5eb2480aa7dd9c0d3))
* **api:** api update ([316c48a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/316c48a6c3416bda4b67ef3084e48b41ca3ee11f))
* **api:** api update ([355be37](https://github.com/roarkhq/sdk-roark-analytics-node/commit/355be3758e00980c3f2f0167fce64ff840795408))
* **api:** api update ([d96e1d2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d96e1d2d75047dfa0caf2efb6ab33911b9b37ac8))
* **api:** api update ([dddb407](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dddb407765785379c838041444a4b08965667e27))
* **api:** api update ([924d296](https://github.com/roarkhq/sdk-roark-analytics-node/commit/924d296a2c6dccff2d2bcdf2a9288bd4b3cf3a4f))
* **api:** api update ([4d6ced2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4d6ced281e761c64c9a91a5a5d905f392230702e))
* **api:** api update ([4cca58e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4cca58ed8975cd0f4adf0d06c2cf726a7f30151b))
* **api:** api update ([7db1fb1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7db1fb185352ffdb9932d88d2effc9f64f817a35))
* **api:** api update ([d5a81e3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d5a81e3c5eb679a334fc7e86812f295949ac094a))
* **api:** api update ([c32df22](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c32df2212f21bd2b890bec35cfdadfa386ffd4da))
* **api:** api update ([b8723cd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b8723cd26e8a0790ef7ef2a17f79203e75a77bfa))
* **api:** api update ([c370ee7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c370ee72d758a6b7137df79d2e201f185a1c01f7))
* **api:** api update ([f098de2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f098de2f835df3833fba7a5ceb794de4524f0880))
* **api:** api update ([f5aa60c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f5aa60ced2ba1e578f4cdaca9e626b4841a95b7c))
* **stlc:** configurable CI runner and private-production-repo support in workflow templates ([9df8cb7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9df8cb76d8da1c4ba6859d092003b078bad9f00c))


### Bug Fixes

* **ci:** bump @arethetypeswrong/cli to ^0.18.0 and run CI workflows on Node 24 ([4fa03e0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4fa03e0e073a8dc5cb5c3acaec322cfd9b7499a7))


### Chores

* **internal:** allow the mock server port to be set with STAINLESS_MOCK_PORT ([a002b55](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a002b55d539d196dab399cb69cf3065bd4446795))

## 2.31.0 (2026-04-28)

Full Changelog: [v2.30.0...v2.31.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.30.0...v2.31.0)

### Features

* **api:** api update ([9cdd3b5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9cdd3b5eb68fd8713068268a2b1c995c8eed8f26))


### Chores

* **internal:** more robust bootstrap script ([892c263](https://github.com/roarkhq/sdk-roark-analytics-node/commit/892c2636c1d353f8ab0b630603aae2b2a14cb0db))

## 2.30.0 (2026-04-20)

Full Changelog: [v2.29.0...v2.30.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.29.0...v2.30.0)

### Features

* **api:** api update ([8d6fee0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8d6fee0291f502d0d96d83229d7b38b70bba3471))
* **api:** api update ([b6521f7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b6521f7cf9c54927bd835704ead82f860641fa3d))
* **api:** api update ([5b8a983](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5b8a983d6c5d607b25770adc02d16b9083722aa8))
* **api:** api update ([de187aa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/de187aaef3996b5c216e18af09878864ce72cdd1))
* **api:** api update ([b14d1c0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b14d1c0726b1083ee06c3d79198a45973c0bd210))
* **api:** api update ([421ce22](https://github.com/roarkhq/sdk-roark-analytics-node/commit/421ce223eac495232daace8d6d72960ee131c5b1))
* **api:** api update ([a430f96](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a430f9636919fed31772c9be1a640040bfcf73b3))
* **api:** api update ([d009396](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d009396ce75c3589c43814afcaa700a80db18414))
* **api:** api update ([5a168e4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5a168e49395425fe0a15af79fef1bf003a45fccf))


### Chores

* **ci:** escape input path in publish-npm workflow ([8846f26](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8846f269b8889d27b2fdf300634b274392f8623a))
* **ci:** skip lint on metadata-only changes ([6355dd7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6355dd743fc10bddcd5e500f1e1fc220274a8707))
* **internal:** codegen related update ([3b35755](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3b35755c8de4ac4a6cc8c4bc53a28e1607392d31))
* **internal:** fix MCP server import ordering ([ccfb13b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ccfb13ba04c2b725f2f671f180c89d98e7cf6980))
* **internal:** fix MCP server TS errors that occur with required client options ([e38c35e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e38c35e0c293c949d7ce116c4a9faf2dca29ad1b))
* **internal:** improve local docs search for MCP servers ([5aca822](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5aca822b90b2256cda6b515cbf915581c95b0878))
* **internal:** improve local docs search for MCP servers ([aec645c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/aec645ce27b808ee5961349eeae06b349d9eeb60))
* **internal:** show error causes in MCP servers when running in local mode ([93d8735](https://github.com/roarkhq/sdk-roark-analytics-node/commit/93d87353828a9d3d1cf75fd0cb8a343af07c15b8))
* **internal:** support custom-instructions-path flag in MCP servers ([6471922](https://github.com/roarkhq/sdk-roark-analytics-node/commit/64719225d36dc2d7c93db6168469bc3d85ad6045))
* **internal:** support local docs search in MCP servers ([b3be405](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b3be4056e314f04e89422a39fb2f615fe07d0f1b))
* **internal:** support type annotations when running MCP in local execution mode ([842282f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/842282f6f61791da1b853064e4744b42c4ca2027))
* **internal:** update gitignore ([cc48f7e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cc48f7efc649738c9070a0c38e02436c337d29aa))
* **internal:** update multipart form array serialization ([dea33dc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dea33dc3ad2244731eb3c773fdc2d577f18e0da9))
* **mcp-server:** add support for session id, forward client info ([44477ba](https://github.com/roarkhq/sdk-roark-analytics-node/commit/44477bac896c762367c06e038a286c54f6e0721b))
* **mcp-server:** increase local docs search result count from 5 to 10 ([29c2a47](https://github.com/roarkhq/sdk-roark-analytics-node/commit/29c2a47835b8ac809178488fce9bfdbf23e3c58e))
* **mcp-server:** log client info ([7b37023](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7b37023ee94c97e646cee5ada0f831591e6f341a))
* **tests:** bump steady to v0.19.6 ([dbc386b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dbc386b161dfe020654c157aea927df8465cd472))
* **tests:** bump steady to v0.19.7 ([7378b69](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7378b6926a2c70c9f86e8a7e4a96859e8caa2f2d))
* **tests:** bump steady to v0.20.1 ([da4eb52](https://github.com/roarkhq/sdk-roark-analytics-node/commit/da4eb528dd8805fa5e47916f4e360a8bc94c6ca5))
* **tests:** bump steady to v0.20.2 ([551452c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/551452ce7f0a23ff68157ad6fe4528bb98667e5a))
* **tests:** bump steady to v0.22.1 ([da8955d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/da8955dd22719b67603667cc52bbd4a27d1a2be8))

## 2.29.0 (2026-03-21)

Full Changelog: [v2.28.0...v2.29.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.28.0...v2.29.0)

### Features

* **api:** api update ([6e00fbd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6e00fbdad88f9c4433a35e815cd2e7ec11f92d43))
* **api:** api update ([6a6889d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6a6889de99a9f44b2c5c07a2d3368cd983bd04a5))


### Chores

* **internal:** make generated MCP servers compatible with Cloudflare worker environments ([bdc8824](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bdc8824269a4e4c83f284f2b9272fbf3091ae635))
* **internal:** support x-stainless-mcp-client-envs header in MCP servers ([79a1c9a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/79a1c9ac390ab63bc61742b7803b53e4ff0880b8))
* **internal:** support x-stainless-mcp-client-permissions headers in MCP servers ([11da672](https://github.com/roarkhq/sdk-roark-analytics-node/commit/11da6722582d8c2592275ee6194175b465bcd967))
* **internal:** tweak CI branches ([7159922](https://github.com/roarkhq/sdk-roark-analytics-node/commit/71599228e9b624907b75881f32783d26ccc6cb2f))
* **internal:** update lockfile ([9befd49](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9befd4955485a55210ebd4d773e90a3fdf9c47a3))
* **tests:** bump steady to v0.19.4 ([e3b6a78](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e3b6a78f0d02bdae972fa90bd60259b1050a40d1))
* **tests:** bump steady to v0.19.5 ([739c25e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/739c25e978c1d7422314a16b7268fc7c9a57de67))


### Refactors

* **tests:** switch from prism to steady ([8051545](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8051545d035c0842dfc524b4bfa24051fb4bd955))

## 2.28.0 (2026-03-13)

Full Changelog: [v2.27.0...v2.28.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.27.0...v2.28.0)

### Features

* **api:** manual updates ([bc363ec](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bc363ec970809de0366cdb0e2c3fb07545090942))
* **api:** manual updates ([6522544](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6522544a67eb6e9cfdcbe130527f4ac44b85c72a))

## 2.27.0 (2026-03-13)

Full Changelog: [v2.26.0...v2.27.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.26.0...v2.27.0)

### Features

* **api:** api update ([0a84b9b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0a84b9bab16ea37b579fe1ef50aed660b9631739))
* **api:** api update ([575f1e3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/575f1e3da02acb84808fe8c280c57ed87e03d8b0))
* **api:** api update ([b744571](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b74457121dc78f701bcde2f80cf03e925efb6c8b))
* **api:** api update ([e6d7d27](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e6d7d27844505ea1c4b7abbea5fdcdd40e747452))
* **api:** api update ([104a36e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/104a36e26dc13c9387ce4292ade19eb1c47cca36))
* **api:** api update ([95224a0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/95224a07787a0dae0c961484bbd84afaddcf667d))
* **api:** api update ([9709930](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9709930055f8afdec5f25384842adcf702b74bc1))
* **api:** api update ([80274c3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/80274c38bf2c06b4bd8252af917a0336b0f55242))
* **api:** api update ([5e15c30](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5e15c30cf71d8319aab09479352f28a6377fb62e))
* **api:** api update ([7c0b96a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7c0b96a21db4b248ef66d1eba381dd5a2d2fee1d))
* **api:** api update ([3f7b485](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3f7b485f4d5dfcee6fd82efd5863b2995b234a51))
* **api:** api update ([96b6be7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/96b6be72df50fbb25fda4aecb9d22b2c54f77cdd))
* **api:** api update ([e9e343c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e9e343cdc65b1ed048320b198d3faaf9e93afef5))
* **api:** api update ([2775974](https://github.com/roarkhq/sdk-roark-analytics-node/commit/277597454dd1470bc41854eeea5573c15ef4507a))
* **mcp:** add an option to disable code tool ([be9517a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/be9517a961d1fb9b7c38de5e6a1e5d0d791ab1fa))


### Bug Fixes

* **client:** preserve URL params already embedded in path ([f8b5c4e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f8b5c4e4b0c242e7623cfa049b1134f2c93c15ef))
* **mcp:** update prompt ([16abe1e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/16abe1e20f7e7fe775919870f4a348d10a06e17a))


### Chores

* **ci:** skip uploading artifacts on stainless-internal branches ([9575211](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9575211edc2defb82ad5d574bca1436050fa7926))
* **internal:** codegen related update ([8cad95b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8cad95b4204da8b66852635721e66f336c314ab0))
* **internal:** codegen related update ([64f27d8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/64f27d89e148eff5f47da971ba7c9799b2d49486))
* **internal:** codegen related update ([62b5ae7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/62b5ae74f90d61bf37859fe0edca264c4475913c))
* **internal:** codegen related update ([168e2c7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/168e2c77581860c5b2c8abf7cd6f99ec483cf613))
* **internal:** codegen related update ([d68fcb2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d68fcb2d8b4817300d1c3d8fab1246198be524c6))
* **internal:** codegen related update ([9b6029f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9b6029f6758cd5c217c47d23876f3aa3356293f0))
* **internal:** codegen related update ([c077d25](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c077d25cb8e8062496f63e024b332a81262b732f))
* **internal:** codegen related update ([a4759f9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a4759f948b4b1d81ec2fa3f540ee0fb50460fd36))
* **internal:** codegen related update ([f7ec851](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f7ec85103038ac4416b667bbf64000c6a7d527d6))
* **internal:** codegen related update ([047bd3d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/047bd3d66b38399e989b933c4b144b999bb19039))
* **internal:** codegen related update ([fef0d40](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fef0d40e341daab5ead1bc5d12b86210513327dc))
* **internal:** codegen related update ([a59d6d3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a59d6d31bcea13b7c543fd9615253a9809edeb47))
* **internal:** codegen related update ([07695bf](https://github.com/roarkhq/sdk-roark-analytics-node/commit/07695bf589110f119cd9821d43cc23a84218a253))
* **internal:** codegen related update ([c78d654](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c78d65474703889911526063dda235cb793cfb6c))
* **internal:** codegen related update ([4ac734b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4ac734b1722139035c33673120ee821c083708b9))
* **internal:** codegen related update ([7b46d8f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7b46d8f3be1d33a2ada064aae5b6f1ed2b2723f9))
* **internal:** codegen related update ([522cf3c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/522cf3c3ca347584b5ea9ee3cd0ecf630e19d3c3))
* **internal:** codegen related update ([6aa6168](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6aa61684949458f09d1c6a2ba67d55b3b6043199))
* **internal:** codegen related update ([3d6f48e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3d6f48ea42b95ab6e1601ab888961a2759b9d87b))
* **internal:** fix MCP Dockerfiles so they can be built without buildkit ([d94be9a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d94be9adf66223ecfc75903043e24b223ee0bd02))
* **internal:** fix MCP Dockerfiles so they can be built without buildkit ([f84302a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f84302a1fe8959df66ff115eb421d10d096efd5c))
* **internal:** move stringifyQuery implementation to internal function ([04a08df](https://github.com/roarkhq/sdk-roark-analytics-node/commit/04a08df20fb30c863cd8ef344c48a9a0693566a1))
* **internal:** update dependencies to address dependabot vulnerabilities ([a1d75bc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a1d75bc0abf89bffc839fd2496e67091cb1e4523))
* **internal:** update lock file ([f3aaf45](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f3aaf4516faea68b8448c336d813d5c12e693db7))
* **internal:** use x-stainless-mcp-client-envs header for MCP remote code tool calls ([fd44bbc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fd44bbc7c469f1172752e9b9513ea95371805bdd))
* **mcp-server:** improve instructions ([ba312b5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ba312b55feffc291bec16409585af301f7dc4de8))
* **mcp-server:** return access instructions for 404 without API key ([cb5a2c7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cb5a2c752bec056e676afdd01864aee1c4ae9a00))
* **test:** do not count install time for mock server timeout ([09e5230](https://github.com/roarkhq/sdk-roark-analytics-node/commit/09e5230a26544c197edf486e9882f5e3257721f3))

## 2.26.0 (2026-02-25)

Full Changelog: [v2.25.0...v2.26.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.25.0...v2.26.0)

### Features

* **api:** api update ([e840d37](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e840d37b7de56ae45e818228e636d135a56a4266))
* **api:** api update ([0acc89b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0acc89b0a4f5703453dfa8241ae767ec0844d5cd))
* **api:** api update ([a393cda](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a393cda2ed8a6dde7749dc957260d9952ed6cde7))
* **api:** api update ([6d3bc0f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6d3bc0f12f5c03937f043a14517b1d58c88fc4a2))
* **api:** api update ([a671aaf](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a671aafda78411e45698048c6e65fe5dd4429f3c))


### Chores

* **internal:** make MCP code execution location configurable via a flag ([af9ddb4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/af9ddb433d79e93e25af7404caeefd460f821866))

## 2.25.0 (2026-02-24)

Full Changelog: [v2.24.0...v2.25.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.24.0...v2.25.0)

### Features

* **api:** api update ([6d1a008](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6d1a008568ca954362f9606180901e8ba517e837))

## 2.24.0 (2026-02-24)

Full Changelog: [v2.23.1...v2.24.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.23.1...v2.24.0)

### Features

* **api:** api update ([99c1619](https://github.com/roarkhq/sdk-roark-analytics-node/commit/99c16199cd20190bad63feebce15a591d5fcda98))
* **api:** api update ([9596712](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9596712112ca726fd5776d91e421d0748e4491a7))
* **api:** api update ([c7f4d69](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c7f4d69407401ca1e3fefb8cececf0d23ca5c1be))
* **api:** api update ([ca3bf1c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ca3bf1c80fc953467423eb8ccb428bd484cde0ef))
* **api:** api update ([e0d6c4f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e0d6c4f5ecd09b58f8ef062594a4f25692889039))
* **api:** api update ([cbeddbe](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cbeddbe0c1fe5b13d473b61630268ac19c1cfbf4))
* **api:** api update ([f1c7105](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f1c71057c304acd7baa5a51d3dfc81c8def1de76))
* **api:** api update ([d70b1c4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d70b1c4a880c6625d3635cd5863ead51ba29b4ad))


### Bug Fixes

* **docs/contributing:** correct pnpm link command ([9a5010f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9a5010fb005c833279c2f69e0792c7a83b2b665a))
* **mcp:** initialize SDK lazily to avoid failing the connection on init errors ([0aa8be3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0aa8be37e573ffc04b2f54caeb8e63717962971a))


### Chores

* **internal:** upgrade @modelcontextprotocol/sdk and hono ([c27af37](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c27af37cbf0357c5f9e1792bf76c9e7866dc2516))
* **internal:** upgrade pnpm version ([ee6fc4a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ee6fc4a8533d97e8789bd63f29f73d64a95d8efb))
* **mcp:** correctly update version in sync with sdk ([56ae3a4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/56ae3a4a8b7ad0f68cfc5e8b5692b2bf8e4ed351))
* update mock server docs ([16e02af](https://github.com/roarkhq/sdk-roark-analytics-node/commit/16e02afd9ccd60551e6da5a916056ae99754f8df))

## 2.23.1 (2026-02-19)

Full Changelog: [v2.23.0...v2.23.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.23.0...v2.23.1)

### Chores

* **internal:** cache fetch instruction calls in MCP server ([86e76c3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/86e76c33a3cf44110f192d0d25c31e94c92d901f))

## 2.23.0 (2026-02-19)

Full Changelog: [v2.22.0...v2.23.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.22.0...v2.23.0)

### Features

* **api:** api update ([f6733e0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f6733e0b53a0cfd09713741a25bcb8933626b6ed))
* **api:** api update ([ad58723](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ad58723ed0f02b641ed32303a7416f56471f08f7))


### Chores

* **internal/client:** fix form-urlencoded requests ([e2ba5eb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e2ba5eb9e95159e7c8e3a9e6a13cada49087dd67))
* **internal:** allow setting x-stainless-api-key header on mcp server requests ([116e104](https://github.com/roarkhq/sdk-roark-analytics-node/commit/116e104c04432eb6b0352ce7e7e7f7b4d31229d8))
* **internal:** avoid type checking errors with ts-reset ([d434221](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d434221fb29f16f9606330174817b318b9e5e062))
* **internal:** improve layout of generated MCP server files ([8d2798e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8d2798e2456196fd0310f5938530650c9495c52e))
* **internal:** improve reliability of MCP servers when using local code mode execution ([f4e8e32](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f4e8e3242066f7fb8fcb6ac3dcba0115ffeabb69))
* **mcp:** forward STAINLESS_API_KEY to docs search endpoint ([3dba960](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3dba960ee99c37f52d94527183a8543e365952b1))

## 2.22.0 (2026-02-11)

Full Changelog: [v2.21.2...v2.22.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.21.2...v2.22.0)

### Features

* **api:** api update ([68c529c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/68c529c4a0c33510a9f988e4c5d76834394fcc97))

## 2.21.2 (2026-02-11)

Full Changelog: [v2.21.1...v2.21.2](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.21.1...v2.21.2)

### Chores

* **internal:** codegen related update ([6fb1d9f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6fb1d9fa50d1a5ca32c64b6a6f48e295eccbbaa9))

## 2.21.1 (2026-02-10)

Full Changelog: [v2.21.0...v2.21.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.21.0...v2.21.1)

### Chores

* remove custom code ([ffba344](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ffba3447da35dfe5e64906bda1b6290164981c4b))

## 2.21.0 (2026-02-10)

Full Changelog: [v2.20.0...v2.21.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.20.0...v2.21.0)

### Features

* **api:** api update ([337193e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/337193e95b52e4054516340367a7cb6e9cb55516))

## 2.20.0 (2026-02-10)

Full Changelog: [v2.19.1...v2.20.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.19.1...v2.20.0)

### Features

* **api:** api update ([af5bc43](https://github.com/roarkhq/sdk-roark-analytics-node/commit/af5bc43133f9342ae7487f64af41f75c39d9dd32))
* **api:** api update ([530d7da](https://github.com/roarkhq/sdk-roark-analytics-node/commit/530d7da85e57cc00a73670c8ac09ffba9b3d7d7f))

## 2.19.1 (2026-02-10)

Full Changelog: [v2.19.0...v2.19.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.19.0...v2.19.1)

### Chores

* configure new SDK language ([b3dff44](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b3dff449254211f442baec52476336263a28376d))

## 2.19.0 (2026-02-10)

Full Changelog: [v2.18.0...v2.19.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.18.0...v2.19.0)

### Features

* **api:** api update ([2665b9f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2665b9f3657b457a5251843b06dbe74ee8e1af00))


### Chores

* remove custom code ([0fca773](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0fca77316bdef0fdc7dba19732b4707f9ba6a55e))

## 2.18.0 (2026-02-09)

Full Changelog: [v2.17.0...v2.18.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.17.0...v2.18.0)

### Features

* **api:** api update ([ae208ae](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ae208aedb4adc5cb449d6fd4475309ee41880c92))


### Chores

* **client:** do not parse responses with empty content-length ([5ae8e87](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5ae8e875c80fea8aa6430ba4cc06ac5f518a727c))
* configure new SDK language ([c2248e8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c2248e862dda02d9f56ab5d7bd1be363f3e3b649))

## 2.17.0 (2026-01-28)

Full Changelog: [v2.16.0...v2.17.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.16.0...v2.17.0)

### Features

* **api:** api update ([371e171](https://github.com/roarkhq/sdk-roark-analytics-node/commit/371e171e48ea4273996cebdbfbb091ca47f0a588))
* **api:** api update ([f6f01ed](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f6f01edf42cecd96110bd4619817132ce870f810))

## 2.16.0 (2026-01-28)

Full Changelog: [v2.15.0...v2.16.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.15.0...v2.16.0)

### Features

* **api:** api update ([063cbe1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/063cbe19a45c10527632962bb330fa48303820fd))


### Chores

* **ci:** upgrade `actions/github-script` ([0621009](https://github.com/roarkhq/sdk-roark-analytics-node/commit/06210097b11c25779b43448d3231e7611c4f1ae9))
* **internal:** update `actions/checkout` version ([cb31a07](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cb31a07bd3855d82183e24649fe6ac0888848466))

## 2.15.0 (2026-01-16)

Full Changelog: [v2.14.0...v2.15.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.14.0...v2.15.0)

### Features

* **api:** api update ([9f1b94b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9f1b94b19bf06e80b3807846f2b42ec6e4cf6ab4))
* **api:** api update ([47ef80a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/47ef80ad5f081fad354acbdc35a7a231ec57ad2a))
* **api:** api update ([9f1ad31](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9f1ad3183d1eee2f5c8392df2292d777796fb942))
* **api:** api update ([1274a74](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1274a749a29d828b6132120874ea2aebf04aa2a1))


### Chores

* break long lines in snippets into multiline ([9e0e6fd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9e0e6fda87227cb9a29f3bbc8adc6180d70827ef))
* **internal:** upgrade babel, qs, js-yaml ([63b69ff](https://github.com/roarkhq/sdk-roark-analytics-node/commit/63b69ffc7e465fe71c017c31fedc3ee3a7f159d9))

## 2.14.0 (2026-01-06)

Full Changelog: [v2.13.1...v2.14.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.13.1...v2.14.0)

### Features

* **api:** api update ([1419ffb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1419ffb74fc6c2e1695b3b3519e1d54c45f37bbb))
* **api:** api update ([e7868be](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e7868be894f344e6e247204d8b1122e12ddcc740))
* **api:** api update ([c7a8af1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c7a8af1d83f5d67950bea0f01848ed1a9a810520))
* **api:** api update ([f21bbcd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f21bbcd3a42ae2ca646b643c914d74f1df2bc82b))
* **api:** api update ([d5f0722](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d5f0722c07b6332e46dddb255f616c4008414bd7))
* **api:** api update ([ee01679](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ee01679e8cbc5e98866557a5b662b7acffd02c5f))
* **api:** api update ([260a38f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/260a38f2527c661052a111daee238cbfc6bf922e))
* **api:** api update ([b1b3cf0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b1b3cf0f3d6f786a8eb9166fc7cb66e869e73751))
* **api:** api update ([9593380](https://github.com/roarkhq/sdk-roark-analytics-node/commit/959338097d535a42cc6204f839724f6f5aaee638))
* **api:** api update ([5d5d2b0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5d5d2b03f7c4bb88ad86d8b001bb06a61df76fc3))
* **api:** api update ([0e22a95](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0e22a95c191c1488c41185d4c21a8fb66576938d))

## 2.13.1 (2025-12-16)

Full Changelog: [v2.13.0...v2.13.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.13.0...v2.13.1)

### Bug Fixes

* **mcp:** correct code tool API endpoint ([24e66c8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/24e66c84d102b34bd63e384aca81ed52f11006f5))
* **mcp:** return correct lines on typescript errors ([b8086fe](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b8086fe20fe31cacb2f06b4b74a194646deb4fba))


### Chores

* **internal:** codegen related update ([8586ca4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8586ca40a4c39f38a83a21e3f5aa55fb5cce673a))
* **internal:** codegen related update ([1124a4a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1124a4aa7e3f0d2580245fbc9f47e817a91cfdbb))

## 2.13.0 (2025-12-04)

Full Changelog: [v2.12.0...v2.13.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.12.0...v2.13.0)

### Features

* **api:** api update ([966e4cb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/966e4cba031df4fa78941e58b52625e28ff55bfd))
* **api:** api update ([992c635](https://github.com/roarkhq/sdk-roark-analytics-node/commit/992c635bd5992bce143fa5b5598c800528e875e2))

## 2.12.0 (2025-11-14)

Full Changelog: [v2.11.0...v2.12.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.11.0...v2.12.0)

### Features

* **api:** api update ([a171797](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a171797c46a7f0bfb3827d2a30792ba5c599a8a3))

## 2.11.0 (2025-11-14)

Full Changelog: [v2.10.0...v2.11.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.10.0...v2.11.0)

### Features

* **api:** api update ([87b0445](https://github.com/roarkhq/sdk-roark-analytics-node/commit/87b04457be9472c4709ae51024a4b3503c8fadbe))

## 2.10.0 (2025-11-14)

Full Changelog: [v2.9.1...v2.10.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.9.1...v2.10.0)

### Features

* **api:** api update ([9d82065](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9d820651e97f261745c068e6d65d62c399056ebd))
* **api:** api update ([2a53363](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2a53363da80496e5846624025690cef918acd3fe))
* **api:** api update ([86d5d23](https://github.com/roarkhq/sdk-roark-analytics-node/commit/86d5d232b8eabfde30024d70b956bc15acb09698))
* **api:** api update ([fa6a848](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fa6a8487aafd0ede336055d7e839061d954d61a0))
* **api:** api update ([82c1e82](https://github.com/roarkhq/sdk-roark-analytics-node/commit/82c1e8246606302c90bf616e6dc20bb98f79b50d))
* **api:** api update ([fb3baba](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fb3baba8c7bf57a300a68c43767054464a6d67bd))
* **api:** api update ([38d8436](https://github.com/roarkhq/sdk-roark-analytics-node/commit/38d8436e1cc7dd0709b9437b21e8a13d3e5f8a41))
* **api:** api update ([ea47082](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ea4708266e68baefbd0637737cc8d52a00352b06))


### Performance Improvements

* faster formatting ([59eeb06](https://github.com/roarkhq/sdk-roark-analytics-node/commit/59eeb060dd497e302c85091ab0f9125915efad40))


### Chores

* do not install brew dependencies in ./scripts/bootstrap by default ([2486fc4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2486fc4a3ad80f172dd44adae59dda37ea9cc6ba))
* **internal:** codegen related update ([1175a66](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1175a66437aea52a2775ac9bec4815ac0340bd0c))
* **internal:** fix incremental formatting in some cases ([72088c3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/72088c34681f28befdfdee5de88d191c7f9648c8))
* **internal:** ignore .eslintcache ([a2ad660](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a2ad66002f98be4f7f38038b4479961dffe230aa))
* **internal:** remove deprecated `compilerOptions.baseUrl` from tsconfig.json ([38a346e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/38a346e9afa0551010e0aba91fd3a01053b9d935))
* **internal:** use npm pack for build uploads ([909eb82](https://github.com/roarkhq/sdk-roark-analytics-node/commit/909eb8273e4f733a3140185f6b5a110114502c1c))

## 2.9.1 (2025-09-18)

Full Changelog: [v2.9.0...v2.9.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.9.0...v2.9.1)

### Bug Fixes

* disable null tests ([11df1c9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/11df1c9e596f669000be38279e7c0d1550ffebad))

## 2.9.0 (2025-09-18)

Full Changelog: [v2.8.0...v2.9.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.8.0...v2.9.0)

### Features

* **api:** api update ([5a95e16](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5a95e166e005bbc9209888d9df6fab1f4b0e5376))

## 2.8.0 (2025-09-18)

Full Changelog: [v2.7.1...v2.8.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.7.1...v2.8.0)

### Features

* **api:** api update ([c6e5fa7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c6e5fa7c11c2e5baa5b5092440b14ccc0fefda7a))

## 2.7.1 (2025-09-09)

Full Changelog: [v2.7.0...v2.7.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.7.0...v2.7.1)

### Bug Fixes

* coerce nullable values to undefined ([2c3f604](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2c3f60422fb3ed4f0450f753f94cb802e3d30b07))


### Chores

* ci build action ([e7dcd61](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e7dcd61b3f582996647a9406e450f8e9d1c608f0))

## 2.7.0 (2025-09-05)

Full Changelog: [v2.6.0...v2.7.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.6.0...v2.7.0)

### Features

* **api:** api update ([1aa6d12](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1aa6d12a96f4269c7b8a51806207696b86d4e2fc))

## 2.6.0 (2025-09-04)

Full Changelog: [v2.5.0...v2.6.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.5.0...v2.6.0)

### Features

* **api:** manual updates ([1fdf365](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1fdf365e44817dbfaea81d0a64ff691ca4ce7d36))

## 2.5.0 (2025-09-04)

Full Changelog: [v2.4.1...v2.5.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.4.1...v2.5.0)

### Features

* **api:** api update ([853bb6f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/853bb6f4c2fdf40d00b8cdc633db097ffb5179d5))

## 2.4.1 (2025-09-03)

Full Changelog: [v2.4.0...v2.4.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.4.0...v2.4.1)

### Chores

* **deps:** update dependency node-fetch to v2.6.13 ([ff9b16f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ff9b16fc33a0adeb51212e4af1d1ce652172d1af))
* **internal:** formatting change ([fbde078](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fbde078f60fd3fb95acdac38dcf3ed8077f0b557))
* **internal:** move publish config ([ad825d3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ad825d3f89f25c3bafea9bafd05fc0d0a293e90f))
* **internal:** remove redundant imports config ([384328f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/384328f35bc3d62726c9d65285ae9ca7a7c40b1b))
* **internal:** update comment in script ([1ab0a78](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1ab0a788b9257d8574d14ba5e070a1b58e763416))
* update @stainless-api/prism-cli to v5.15.0 ([1a0d475](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1a0d4750ae8d062a3874bd27f0fbf39ee562f957))
* update CI script ([a795a78](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a795a78fb5bfac4cfc3815a1bc7b5fe892385990))

## 2.4.0 (2025-07-28)

Full Changelog: [v2.3.0...v2.4.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.3.0...v2.4.0)

### Features

* **api:** api update ([ae4ca28](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ae4ca2813383bca0504b2375583e6b4acbea9604))

## 2.3.0 (2025-07-25)

Full Changelog: [v2.2.0...v2.3.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.2.0...v2.3.0)

### Features

* **api:** api update ([28732f1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/28732f1aef07168200503820b9cd9c3396b98afe))

## 2.2.0 (2025-07-25)

Full Changelog: [v2.1.0...v2.2.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.1.0...v2.2.0)

### Features

* **api:** api update ([519db50](https://github.com/roarkhq/sdk-roark-analytics-node/commit/519db506f8e064510b77b1e11e48fb105a5190ba))

## 2.1.0 (2025-07-25)

Full Changelog: [v2.0.0...v2.1.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v2.0.0...v2.1.0)

### Features

* **api:** api update ([9ea4dca](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9ea4dca84f0feb1fa81edac4919f009452938994))

## 2.0.0 (2025-07-25)

Full Changelog: [v0.333.0...v2.0.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.333.0...v2.0.0)

### Features

* **api:** api update ([d75dd64](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d75dd64e3d98eb1fc35a54713b44de961debabf6))
* **api:** api update ([b6d219e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b6d219eaa39a93e8d4ee9a3498fd9ebe613a703b))
* **api:** api update ([51f78ae](https://github.com/roarkhq/sdk-roark-analytics-node/commit/51f78ae5b47c3a6bae485b7b350f7202f27b577f))
* **api:** api update ([49d9d76](https://github.com/roarkhq/sdk-roark-analytics-node/commit/49d9d768e22533e4880199ac8409fb67df076702))
* **api:** api update ([f05b3df](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f05b3df509d12748d1a4a7ebb085d7ccd1f8b181))


### Chores

* make some internal functions async ([6b0ee60](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6b0ee604d2ab2e49aaf62157bbd1b6356a242569))

## 0.333.0 (2025-07-08)

Full Changelog: [v0.332.0...v0.333.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.332.0...v0.333.0)

### Features

* **api:** api update ([f9890ae](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f9890ae2e46e3d355460d3432a54fc7468e23e6d))

## 0.332.0 (2025-07-07)

Full Changelog: [v0.331.2...v0.332.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.331.2...v0.332.0)

### Features

* **api:** api update ([2645bd8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2645bd8c8ac93e25b7682b062ce7425252a26716))

## 0.331.2 (2025-07-03)

Full Changelog: [v0.331.1...v0.331.2](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.331.1...v0.331.2)

### Bug Fixes

* **client:** don't send `Content-Type` for bodyless methods ([ac81569](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ac81569c9ab6222bd09868f875d4295dbab79ee3))


### Chores

* **ci:** only run for pushes and fork pull requests ([b8174cf](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b8174cfc46f0fc6d30b4a48279a432072ad0df96))
* mention unit type in timeout docs ([253c8aa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/253c8aa4992fcd84cee31078efefd868eb8ab0d3))

## 0.331.1 (2025-06-27)

Full Changelog: [v0.331.0...v0.331.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.331.0...v0.331.1)

### Bug Fixes

* **ci:** release-doctor — report correct token name ([514ae3a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/514ae3a6d09783dcc2ad2ae2bf088b2b592ba8bf))


### Chores

* **internal:** codegen related update ([35701a9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/35701a93e09399410be8c90034b5bc10989c76c1))

## 0.331.0 (2025-06-24)

Full Changelog: [v0.330.0...v0.331.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.330.0...v0.331.0)

### Features

* **api:** api update ([bfa3fee](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bfa3feee543d7ab7be7cb916d0a410220f82f5fa))


### Refactors

* **types:** replace Record with mapped types ([57e7cac](https://github.com/roarkhq/sdk-roark-analytics-node/commit/57e7cacd50453dcee6a3a5bf1108eb51315363b6))

## 0.330.0 (2025-06-23)

Full Changelog: [v0.329.0...v0.330.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.329.0...v0.330.0)

### Features

* **api:** api update ([3f4b34d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3f4b34d5206ced71ef0006f93c2ab8f11cf1b593))
* **client:** add support for endpoint-specific base URLs ([f246b25](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f246b2555101d57f8b6c319c53437d0827e5446f))


### Bug Fixes

* publish script — handle NPM errors correctly ([0b7c880](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0b7c880d2f264656b3dd752b293bc3e684f9c32c))


### Chores

* **ci:** enable for pull requests ([c22978a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c22978a47a4709556805fd349d9e42ff568f449b))
* **internal:** codegen related update ([894f088](https://github.com/roarkhq/sdk-roark-analytics-node/commit/894f08828c51c580696e6e5b722ab2d79906749b))
* **internal:** make base APIResource abstract ([36b133a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/36b133a5b653980bf55530ce1ba6698e20ad2d60))

## 0.329.0 (2025-06-04)

Full Changelog: [v0.328.0...v0.329.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.328.0...v0.329.0)

### Features

* **api:** api update ([fcb8db5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fcb8db545bab66fb84be18f322dcd3847c91fe0d))

## 0.328.0 (2025-06-04)

Full Changelog: [v0.327.0...v0.328.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.327.0...v0.328.0)

### Features

* **api:** api update ([f93e716](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f93e7165b3a5519085d791ff9477b4ffd93cd0ad))


### Chores

* **docs:** use top-level-await in example snippets ([3ac865f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3ac865fa817d34d58bd9f82ee7d07f923157245a))

## 0.327.0 (2025-06-04)

Full Changelog: [v0.326.0...v0.327.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.326.0...v0.327.0)

### Features

* **api:** api update ([2505e00](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2505e0021bf906a8022d33aea2cbb99881b9b552))

## 0.326.0 (2025-06-04)

Full Changelog: [v0.325.0...v0.326.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.325.0...v0.326.0)

### Features

* **api:** api update ([23e99b6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/23e99b6f14c02edb15dde099087a9ae4ef08c374))
* **api:** api update ([57a490c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/57a490c3e6cf6fa151a000437682981bb11035f0))

## 0.325.0 (2025-06-04)

Full Changelog: [v0.324.0...v0.325.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.324.0...v0.325.0)

### Features

* **api:** api update ([fb77597](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fb7759750b616d2d2e9bf88978de77157a042313))
* **api:** api update ([689d8d9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/689d8d97951ed0021453bc4722f182f3c0d4e6d8))

## 0.324.0 (2025-06-03)

Full Changelog: [v0.323.0...v0.324.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.323.0...v0.324.0)

### Features

* **api:** api update ([548364d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/548364df880b8c20cce1e1459bc043e9c2edcd1e))

## 0.323.0 (2025-06-03)

Full Changelog: [v0.322.0...v0.323.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.322.0...v0.323.0)

### Features

* **api:** api update ([17a9133](https://github.com/roarkhq/sdk-roark-analytics-node/commit/17a913311ac483910d0175a516a6fd3a172c6bb9))

## 0.322.0 (2025-06-03)

Full Changelog: [v0.321.0...v0.322.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.321.0...v0.322.0)

### Features

* **api:** api update ([18a662b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/18a662b81c58dc7eac50d17f34fcb96f13ff8d20))
* **api:** api update ([17e75c3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/17e75c35c78d26542f28e6664f8d64deff82ba0d))

## 0.321.0 (2025-06-03)

Full Changelog: [v0.320.0...v0.321.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.320.0...v0.321.0)

### Features

* **api:** api update ([ee88e14](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ee88e146467fd52a59fc92ceb5357285c51d0114))

## 0.320.0 (2025-06-02)

Full Changelog: [v0.319.0...v0.320.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.319.0...v0.320.0)

### Features

* **api:** api update ([280d080](https://github.com/roarkhq/sdk-roark-analytics-node/commit/280d0803ced9c5ae0788d42f7e4a89eeebd6cb9b))
* **api:** api update ([f275f44](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f275f442f96161713a638736015865621ffd8a1c))

## 0.319.0 (2025-06-01)

Full Changelog: [v0.318.0...v0.319.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.318.0...v0.319.0)

### Features

* **api:** api update ([a0e00fb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a0e00fb6b10297f9e528c2fbe269b0b1c72512b9))
* **api:** api update ([4513e86](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4513e8602fe135cbf293a9fb7f4569c5e396f018))

## 0.318.0 (2025-05-31)

Full Changelog: [v0.317.0...v0.318.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.317.0...v0.318.0)

### Features

* **api:** api update ([e8fe5a6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e8fe5a6aaba05cfbd053df0f98b41589c22aca48))
* **api:** api update ([e7e0f23](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e7e0f23f452b6bd2c199486bb968a6ee66b8a792))
* **api:** api update ([c55652e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c55652e6ceb9c3d35e26bc814773f792fd003edf))
* **api:** api update ([8ca91b8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8ca91b8a1c754590a2178fb86a0cb74a810f91e1))
* **api:** api update ([7dfa21f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7dfa21f7810d2cd728552d3745702496351891c1))
* **api:** api update ([01f3984](https://github.com/roarkhq/sdk-roark-analytics-node/commit/01f3984102deeb1752a56daef4f22e6ca85fb821))

## 0.317.0 (2025-05-30)

Full Changelog: [v0.316.0...v0.317.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.316.0...v0.317.0)

### Features

* **api:** api update ([4392fef](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4392fef1b0de4bcc92ed8f3d18a04486125b3e83))

## 0.316.0 (2025-05-30)

Full Changelog: [v0.315.0...v0.316.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.315.0...v0.316.0)

### Features

* **api:** api update ([3f4b342](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3f4b3428f1c3533cf5485ff2428dab43802b5199))
* **api:** api update ([02a62ef](https://github.com/roarkhq/sdk-roark-analytics-node/commit/02a62ef4dd84a2cd2ba5eb1d7ab0a013ae8bacd3))
* **api:** api update ([cea527e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cea527e5765bdfeb05fdf30daf40e90b54ce27a6))

## 0.315.0 (2025-05-29)

Full Changelog: [v0.314.0...v0.315.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.314.0...v0.315.0)

### Features

* **api:** api update ([750917d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/750917df3645b322bd69abfd1510be5664c60870))
* **api:** api update ([5b511f1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5b511f1a3d97c24e8c81a0f5a55732f5fe64c697))

## 0.314.0 (2025-05-29)

Full Changelog: [v0.313.0...v0.314.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.313.0...v0.314.0)

### Features

* **api:** api update ([a8ee134](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a8ee1346e06d6d486ca0460db980d8ff110dd167))
* **api:** api update ([8a290da](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8a290da3588521214b0f4fab78ee574df7d2ad31))
* **api:** api update ([28c7e48](https://github.com/roarkhq/sdk-roark-analytics-node/commit/28c7e48f9fd53da94629edcbd0b8f9f91f7b38bf))


### Chores

* **internal:** codegen related update ([11e6871](https://github.com/roarkhq/sdk-roark-analytics-node/commit/11e68718d57806442872ec79e6886256af73dc41))

## 0.313.0 (2025-05-28)

Full Changelog: [v0.312.0...v0.313.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.312.0...v0.313.0)

### Features

* **api:** api update ([6304a1f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6304a1f2274d1bb7b9c45a08c635e187271940d2))
* **api:** api update ([58da839](https://github.com/roarkhq/sdk-roark-analytics-node/commit/58da8393a532b22c331af6c1c37bef783a0816d2))
* **api:** api update ([a61eb06](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a61eb061ae1649c916adb1f3c00dd71d2b496601))

## 0.312.0 (2025-05-28)

Full Changelog: [v0.311.0...v0.312.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.311.0...v0.312.0)

### Features

* **api:** api update ([982a1ae](https://github.com/roarkhq/sdk-roark-analytics-node/commit/982a1aeec7bfedb1c1b8e02c0349eabc2e9c42d5))


### Chores

* improve publish-npm script --latest tag logic ([b46c7ce](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b46c7cef42847be3836174cdb33c9bfbab00406e))

## 0.311.0 (2025-05-28)

Full Changelog: [v0.310.0...v0.311.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.310.0...v0.311.0)

### Features

* **api:** api update ([aa121ca](https://github.com/roarkhq/sdk-roark-analytics-node/commit/aa121ca068427ab8ab87971344406ca529bce02d))
* **api:** api update ([7652a32](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7652a32c687a7c3d63332e0c92620e129dc3266b))

## 0.310.0 (2025-05-27)

Full Changelog: [v0.309.0...v0.310.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.309.0...v0.310.0)

### Features

* **api:** api update ([09f458d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/09f458de007964eecfb65950ea4b2e39b1d27bba))
* **api:** api update ([b8fd543](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b8fd5433673cac8f634c11bd2d502b1803e42b23))

## 0.309.0 (2025-05-26)

Full Changelog: [v0.308.0...v0.309.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.308.0...v0.309.0)

### Features

* **api:** api update ([b7a8eac](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b7a8eac85a1f7398084888519dd472141fddb75b))
* **api:** api update ([8d8e04d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8d8e04dd770d5a993f8899c1f4e6b719549bd593))
* **api:** api update ([b9f3377](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b9f33778023ee6decc6541a9d4a81d6f82f542e7))
* **api:** api update ([16c2862](https://github.com/roarkhq/sdk-roark-analytics-node/commit/16c28626ec47c6457ecc218e7e009d801a8244ec))

## 0.308.0 (2025-05-26)

Full Changelog: [v0.307.0...v0.308.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.307.0...v0.308.0)

### Features

* **api:** api update ([2549b9c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2549b9c28614552eda08c6dca7c00659bfbd23dd))
* **api:** api update ([262b864](https://github.com/roarkhq/sdk-roark-analytics-node/commit/262b864b87ed7fee5f878e046c7a172825e33542))
* **api:** api update ([e62e008](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e62e00800a5c8483a3cd00d929d2fa4c4a6866b3))
* **api:** api update ([7203634](https://github.com/roarkhq/sdk-roark-analytics-node/commit/72036342c322e3437ee5a980ae40e899a3b3d2c4))
* **api:** api update ([33c739d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/33c739d853e2dabe9bc8373b137e1f3851e189dd))

## 0.307.0 (2025-05-26)

Full Changelog: [v0.306.0...v0.307.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.306.0...v0.307.0)

### Features

* **api:** api update ([18deb96](https://github.com/roarkhq/sdk-roark-analytics-node/commit/18deb9628d4f488b3d711cc75a9f3d6392700892))

## 0.306.0 (2025-05-25)

Full Changelog: [v0.305.0...v0.306.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.305.0...v0.306.0)

### Features

* **api:** api update ([2dce874](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2dce87416cf846629f19ac45a6dfab09bfa7454b))
* **api:** api update ([e6eb975](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e6eb9757d9f234b14de0d8e631367ea9f3dc6306))
* **api:** api update ([05ee053](https://github.com/roarkhq/sdk-roark-analytics-node/commit/05ee053c1387edb5a8bbf04024ba34ad0167f6af))
* **api:** api update ([e0b3973](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e0b39736de76844d2d21be93f5f4a2f5dcbdb363))
* **api:** api update ([4ac456d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4ac456d01cbef7f3cfe5221e0792a517e6faf96f))

## 0.305.0 (2025-05-25)

Full Changelog: [v0.304.0...v0.305.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.304.0...v0.305.0)

### Features

* **api:** api update ([18af395](https://github.com/roarkhq/sdk-roark-analytics-node/commit/18af3954594d5b5549e4d845ac104ece754315ff))
* **api:** api update ([dde516b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dde516bae66e0ce4bc8c60a7128f10e68a61a0f7))
* **api:** api update ([098c6af](https://github.com/roarkhq/sdk-roark-analytics-node/commit/098c6afb754001b15636e72fd4f1e45a596dd791))

## 0.304.0 (2025-05-25)

Full Changelog: [v0.303.0...v0.304.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.303.0...v0.304.0)

### Features

* **api:** api update ([73fbebe](https://github.com/roarkhq/sdk-roark-analytics-node/commit/73fbebea73797d7c4857060953896d76e219e4c4))
* **api:** api update ([95bfca2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/95bfca25953e287282620d82169647038e5d4c17))
* **api:** api update ([e348539](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e3485397b8ddfe63ac48449af4f247fede266c27))

## 0.303.0 (2025-05-23)

Full Changelog: [v0.302.0...v0.303.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.302.0...v0.303.0)

### Features

* **api:** api update ([adc593a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/adc593a82fd7da2ca266e63531caacb3d5843f7c))

## 0.302.0 (2025-05-22)

Full Changelog: [v0.301.0...v0.302.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.301.0...v0.302.0)

### Features

* **api:** api update ([68934e6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/68934e6e5de536d91a83072b5bb3b36df32ea092))

## 0.301.0 (2025-05-22)

Full Changelog: [v0.300.0...v0.301.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.300.0...v0.301.0)

### Features

* **api:** api update ([a69e114](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a69e114cb513b42d1e5a9aa69d6ebad0a8af0db2))


### Chores

* **docs:** grammar improvements ([75162b5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/75162b52b52ea603ca7e4f17e674b8aa41a348ce))

## 0.300.0 (2025-05-22)

Full Changelog: [v0.299.0...v0.300.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.299.0...v0.300.0)

### Features

* **api:** api update ([9ae3ec4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9ae3ec4d58eb745ea92745aaf6c1069b31f777c4))
* **api:** api update ([cfef426](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cfef42654e714d4ded85aacbc73d637d001c02aa))
* **api:** api update ([431e366](https://github.com/roarkhq/sdk-roark-analytics-node/commit/431e366f6d9eed5baedf2a02f234846713a634fd))
* **api:** api update ([7f8a11a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7f8a11ae6161d2d21576308cf6f1764ee1782582))

## 0.299.0 (2025-05-21)

Full Changelog: [v0.298.0...v0.299.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.298.0...v0.299.0)

### Features

* **api:** api update ([f90574a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f90574a645c1dba68e527fb570e03c434eb5f509))

## 0.298.0 (2025-05-21)

Full Changelog: [v0.297.0...v0.298.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.297.0...v0.298.0)

### Features

* **api:** api update ([36df9ce](https://github.com/roarkhq/sdk-roark-analytics-node/commit/36df9ce99f6ab95070ec62b90859ffdacb9a35bc))
* **api:** api update ([7a169ee](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7a169eef87e857c6932defe83ae3234086f0d48a))

## 0.297.0 (2025-05-20)

Full Changelog: [v0.296.0...v0.297.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.296.0...v0.297.0)

### Features

* **api:** api update ([b6216cd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b6216cd81416a696c47b8daf35256af2b86ceb7a))
* **api:** api update ([0917303](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0917303d7a8cc7e8a998d1ae7acf4f7ba67f67a6))
* **api:** api update ([87f48fd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/87f48fdb724c186ad1599f2c6dca8c0dd180d74b))
* **api:** api update ([16ba340](https://github.com/roarkhq/sdk-roark-analytics-node/commit/16ba3401b391166614903e4687b8610fbc678512))
* **api:** api update ([534b759](https://github.com/roarkhq/sdk-roark-analytics-node/commit/534b75907ab793d1c2fdd4b3c2d4ea19b0d6fb4d))

## 0.296.0 (2025-05-19)

Full Changelog: [v0.295.0...v0.296.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.295.0...v0.296.0)

### Features

* **api:** api update ([37929c3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/37929c3c8cd9465539d4e96fdc6529e946905b76))

## 0.295.0 (2025-05-19)

Full Changelog: [v0.294.0...v0.295.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.294.0...v0.295.0)

### Features

* **api:** api update ([f91b0d9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f91b0d9581486b3f54c7b6e3ec1fd04544344289))
* **api:** api update ([ed3f6ce](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ed3f6ce8c2af723082bed0c8e150b34cc9aafe2f))
* **api:** api update ([97446c5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/97446c5811a093207ced266212d8b9a00be0942f))
* **api:** api update ([bb682ea](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bb682ea934ca7a522820c7021e574a7f66c93dc6))
* **api:** api update ([3d5947f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3d5947f90d675af14746a333591fc1f877c15a56))
* **api:** api update ([2a7ee80](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2a7ee80110a7fca01570f2d83f8a685b71973f5e))
* **api:** api update ([485787e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/485787e99743c1aed86c1b74becf2f29d09ebb88))

## 0.294.0 (2025-05-19)

Full Changelog: [v0.293.0...v0.294.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.293.0...v0.294.0)

### Features

* **api:** api update ([650ca32](https://github.com/roarkhq/sdk-roark-analytics-node/commit/650ca320618f455ced62d28a01d854687cd1b062))
* **api:** api update ([858cd3c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/858cd3c79ba3528cfa139d543b7f126a36411b5e))

## 0.293.0 (2025-05-19)

Full Changelog: [v0.292.0...v0.293.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.292.0...v0.293.0)

### Features

* **api:** api update ([deb8508](https://github.com/roarkhq/sdk-roark-analytics-node/commit/deb8508b6931a26e5541c7188c76c173bbac0d61))
* **api:** api update ([bfb1ce1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bfb1ce1fdd29210c8e24aa2acb71d6b1e347587f))
* **api:** api update ([4e9b692](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4e9b6923132ad51ef9003721c151b4776afe3041))
* **api:** api update ([6cf9a75](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6cf9a75414b1fd324a264671fb0f58618fb67940))
* **api:** api update ([2ca4d39](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2ca4d39575bd3fd91a529066e73c012d3b9f406a))

## 0.292.0 (2025-05-16)

Full Changelog: [v0.291.0...v0.292.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.291.0...v0.292.0)

### Features

* **api:** api update ([ab4ade5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ab4ade564853de9b423c1ee9adb1acf9e29bb7d4))
* **api:** api update ([8a592f5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8a592f57157d8f90bec044a48dc7f7ed883242dc))
* **api:** api update ([220ab51](https://github.com/roarkhq/sdk-roark-analytics-node/commit/220ab517bd3b1ea6c7ae8ed0dbcec10b9c9df7d9))

## 0.291.0 (2025-05-14)

Full Changelog: [v0.290.0...v0.291.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.290.0...v0.291.0)

### Features

* **api:** api update ([a5c75b1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a5c75b142de9cd469da5f19fdb8c22a01963cf12))
* **api:** api update ([1fefca0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1fefca011291255bf863d0a7124827dd5648db52))

## 0.290.0 (2025-05-13)

Full Changelog: [v0.289.0...v0.290.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.289.0...v0.290.0)

### Features

* **api:** api update ([e2bf874](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e2bf874ba09e72aeb1676c01440adbc1114ec01f))

## 0.289.0 (2025-05-12)

Full Changelog: [v0.288.0...v0.289.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.288.0...v0.289.0)

### Features

* **api:** api update ([ef3e422](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ef3e422481d7cf16dc7ea9db0bca271d6f5b6bf3))
* **api:** api update ([22cfc94](https://github.com/roarkhq/sdk-roark-analytics-node/commit/22cfc94910ca94b92395fde7e7d9f7502c69f728))

## 0.288.0 (2025-05-11)

Full Changelog: [v0.287.0...v0.288.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.287.0...v0.288.0)

### Features

* **api:** api update ([f9fede9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f9fede945372e82462a94e60ef20d4944713d3c9))
* **api:** api update ([bfa614b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bfa614b0bb2a5d0003a5ac28be42afad5205b7d0))

## 0.287.0 (2025-05-09)

Full Changelog: [v0.286.0...v0.287.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.286.0...v0.287.0)

### Features

* **api:** api update ([d63c3e3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d63c3e3315c82f3398d265e2bb10be0a83349825))

## 0.286.0 (2025-05-08)

Full Changelog: [v0.285.0...v0.286.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.285.0...v0.286.0)

### Features

* **api:** api update ([61920d6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/61920d6015669fb2b43e8367609b0d028e3c273a))
* **api:** api update ([b875d5f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b875d5f7359621390df72c2d0ebc7510baae69b5))
* **api:** api update ([154ba43](https://github.com/roarkhq/sdk-roark-analytics-node/commit/154ba435d1e9c829c725e9839744bd8cb0455b5d))
* **api:** api update ([139097d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/139097d05342d7fa64e680f24b513eaf6f084397))

## 0.285.0 (2025-05-07)

Full Changelog: [v0.284.0...v0.285.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.284.0...v0.285.0)

### Features

* **api:** api update ([6cfd824](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6cfd8242dea26b8a895118cdbb115d42f31f49b7))
* **api:** api update ([a456afe](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a456afec88010d19079aa5fd3efa59200455b701))
* **api:** api update ([e822745](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e822745a50e147d89abe87e8554626964f506283))
* **api:** api update ([da800d1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/da800d1d16afb52dd8532425a61feb687fceb8d4))
* **api:** api update ([a245e44](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a245e44b4752c8fb795de9b0da8c82273862fe8a))
* **api:** api update ([e35fc63](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e35fc637931550f53567a797232a4da2ba36211d))


### Chores

* **ci:** bump node version for release workflows ([2699b99](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2699b99f2a4649cebcfd111b30614e4db93efba9))


### Documentation

* add examples to tsdocs ([b6ef5bd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b6ef5bd88f76bd2b4b990e3b1cd0c9f8f57b840c))

## 0.284.0 (2025-05-06)

Full Changelog: [v0.283.0...v0.284.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.283.0...v0.284.0)

### Features

* **api:** api update ([63cf847](https://github.com/roarkhq/sdk-roark-analytics-node/commit/63cf8471128da3d63377de6f4fe0fb3e4e3d4d8f))

## 0.283.0 (2025-05-06)

Full Changelog: [v0.282.0...v0.283.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.282.0...v0.283.0)

### Features

* **api:** api update ([1b37dd9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1b37dd9f2956934be6ef9f94c6819add08b26d0b))
* **api:** api update ([390fec1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/390fec1ba28df333ce9625ce76b05dc8d6ff7072))

## 0.282.0 (2025-05-05)

Full Changelog: [v0.281.0...v0.282.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.281.0...v0.282.0)

### Features

* **api:** api update ([92ba4ee](https://github.com/roarkhq/sdk-roark-analytics-node/commit/92ba4ee1dd440eac73bcdd7df5293af2e7ac7319))

## 0.281.0 (2025-05-05)

Full Changelog: [v0.280.0...v0.281.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.280.0...v0.281.0)

### Features

* **api:** api update ([bc47efe](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bc47efe376576d9bc72d7ce889606b8ee0d51630))
* **api:** api update ([8a5e25b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8a5e25b268ed05b99184e95e4667a996624c6500))
* **api:** api update ([ab2bd35](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ab2bd358c82859778d7f737d9450bdeef23b38ef))

## 0.280.0 (2025-05-03)

Full Changelog: [v0.279.0...v0.280.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.279.0...v0.280.0)

### Features

* **api:** api update ([ea6704c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ea6704c49279a51b16d7d08a71ff3cde28d77abe))
* **api:** api update ([dab1e54](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dab1e544bb55df2986b4352100039bfa4f8720f7))

## 0.279.0 (2025-05-02)

Full Changelog: [v0.278.0...v0.279.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.278.0...v0.279.0)

### Features

* **api:** api update ([ec191d8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ec191d850490149970c7fca758937bf1cda23374))
* **api:** api update ([cb1f7d8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cb1f7d8fb46ecff29709dc55552f1373fccbbb69))
* **api:** api update ([3c9aee0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3c9aee030fdcf0c2e9c603c4227fe7a6bba2dd34))

## 0.278.0 (2025-05-02)

Full Changelog: [v0.277.0...v0.278.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.277.0...v0.278.0)

### Features

* **api:** api update ([1342d12](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1342d12c9e640ce99c7fa86378673d66d6ab2b42))
* **api:** api update ([fcb5201](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fcb5201dc9221be7540b9f4052e4262e16f656b6))
* **api:** api update ([7bf20a2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7bf20a2d44588e1f87844be35850a3f6bca5648b))
* **api:** api update ([8188387](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8188387ef04fe7eb4da9a4fbd2076cb08358f0fb))
* **api:** api update ([98c3f24](https://github.com/roarkhq/sdk-roark-analytics-node/commit/98c3f24adc69d4383106b8b084ff14cd5890ec95))

## 0.277.0 (2025-05-02)

Full Changelog: [v0.276.0...v0.277.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.276.0...v0.277.0)

### Features

* **api:** api update ([badf137](https://github.com/roarkhq/sdk-roark-analytics-node/commit/badf137736d701fbe91c1733b7dd4851e80b25c3))
* **api:** api update ([9440ed7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9440ed70a38f83de5e41943421b7c25af80d76e4))
* **api:** api update ([5bae666](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5bae666702c04d52a93149d6adee1f600866f4bc))
* **api:** api update ([fb129e2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fb129e24d57894be917c652485927597555ff6be))
* **api:** api update ([ba9f25c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ba9f25cd52e4c5935b5e44e883604e52fa805fcc))
* **api:** api update ([c4009fd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c4009fde0a8c7e1deed1a68d213d66b3f29b06ba))

## 0.276.0 (2025-05-01)

Full Changelog: [v0.275.0...v0.276.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.275.0...v0.276.0)

### Features

* **api:** api update ([a41b7d1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a41b7d1fb6ed9b890941b10831a0834617533f20))


### Documentation

* **readme:** fix typo ([8f6b688](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8f6b6888a016e538e1f7c8ca29ebe827b4891c4b))

## 0.275.0 (2025-04-30)

Full Changelog: [v0.274.0...v0.275.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.274.0...v0.275.0)

### Features

* **api:** api update ([85c7d29](https://github.com/roarkhq/sdk-roark-analytics-node/commit/85c7d290ac973cdc6ab7d2f0216109b3efa5e514))

## 0.274.0 (2025-04-29)

Full Changelog: [v0.273.0...v0.274.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.273.0...v0.274.0)

### Features

* **api:** api update ([dbf4406](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dbf440645aa3b27254ef21910d55cc89b9555f7a))

## 0.273.0 (2025-04-29)

Full Changelog: [v0.272.0...v0.273.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.272.0...v0.273.0)

### Features

* **api:** api update ([25f64ce](https://github.com/roarkhq/sdk-roark-analytics-node/commit/25f64cea6a97ef009f4672f955ee7f8715491c9a))

## 0.272.0 (2025-04-29)

Full Changelog: [v0.271.0...v0.272.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.271.0...v0.272.0)

### Features

* **api:** api update ([3ef65c8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3ef65c8c7a5f201dc1767a8e88890ea8acca0a9c))

## 0.271.0 (2025-04-27)

Full Changelog: [v0.270.0...v0.271.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.270.0...v0.271.0)

### Features

* **api:** api update ([c1dce76](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c1dce76ea3b06f1915de0851d45ca5748bca875c))

## 0.270.0 (2025-04-25)

Full Changelog: [v0.269.0...v0.270.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.269.0...v0.270.0)

### Features

* **api:** api update ([80f6765](https://github.com/roarkhq/sdk-roark-analytics-node/commit/80f6765035f0c6d8a0852a2444790de7e6823a48))
* **api:** api update ([8b785ae](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8b785ae5ee3859b66bca42f14f89002d6ea99b59))
* **api:** api update ([9155f78](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9155f78bc188941543a4866a9ba11f9b268c7ff2))
* **api:** api update ([5942fbc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5942fbc653dd08eff0c0f56541f13b869c2d6141))
* **api:** api update ([a64a493](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a64a493027208dd8228ed64f338dd73517e75d0f))
* **api:** api update ([5653228](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5653228f2576d4459d4531a39c71ff09d4a523dd))
* **api:** api update ([e8ca356](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e8ca3561f0c4bdc9fb04ba11ccd16e1d632a811c))
* **api:** api update ([d97fa55](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d97fa55049b5dd7151d8df67445211976f0698cc))

## 0.269.0 (2025-04-25)

Full Changelog: [v0.268.0...v0.269.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.268.0...v0.269.0)

### Features

* **api:** api update ([6a15500](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6a155002e58e08d001374ca6b063ed340c07388f))
* **api:** api update ([50095cd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/50095cd04db295fbf232af23151db47c40e5e2f1))
* **api:** api update ([bd4b921](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bd4b921b451ec7616b78d92c34440021e00f5e92))


### Chores

* **ci:** only use depot for staging repos ([45861f7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/45861f7295921cb535a080c613b7f514c3022a85))
* **internal:** codegen related update ([02c9908](https://github.com/roarkhq/sdk-roark-analytics-node/commit/02c9908899dddac22817a8abcae8de6109f0b039))

## 0.268.0 (2025-04-23)

Full Changelog: [v0.267.0...v0.268.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.267.0...v0.268.0)

### Features

* **api:** api update ([8d3b72a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8d3b72acb5615e9a0e4730921274adac02adc8f8))


### Chores

* **ci:** add timeout thresholds for CI jobs ([4ef8195](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4ef8195f8af3b99b5d3adda345da1aedc07d21f7))

## 0.267.0 (2025-04-23)

Full Changelog: [v0.266.0...v0.267.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.266.0...v0.267.0)

### Features

* **api:** api update ([225b149](https://github.com/roarkhq/sdk-roark-analytics-node/commit/225b1493b1aa3d3c2ea84294ca0df3629b99d9c1))
* **api:** api update ([74d8035](https://github.com/roarkhq/sdk-roark-analytics-node/commit/74d8035eb979145b62d4aa1e64bc34ae416f90da))
* **api:** api update ([2509135](https://github.com/roarkhq/sdk-roark-analytics-node/commit/25091357daad58d38495ee81e13611ce90cc1402))

## 0.266.0 (2025-04-22)

Full Changelog: [v0.265.0...v0.266.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.265.0...v0.266.0)

### Features

* **api:** api update ([9258ac9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9258ac94206a4c6f63ce752339528fb4d111ed84))
* **api:** api update ([f1b79df](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f1b79df882d4acb8b63f6ddc3c057aa71c304cdd))

## 0.265.0 (2025-04-20)

Full Changelog: [v0.264.0...v0.265.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.264.0...v0.265.0)

### Features

* **api:** api update ([d83bd8e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d83bd8e41cb96fe99b39036a609281840558337a))

## 0.264.0 (2025-04-19)

Full Changelog: [v0.263.0...v0.264.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.263.0...v0.264.0)

### Features

* **api:** api update ([7ab67b3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7ab67b30af09d42c0ed0e94009bcce53340d9ae1))

## 0.263.0 (2025-04-17)

Full Changelog: [v0.262.0...v0.263.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.262.0...v0.263.0)

### Features

* **api:** api update ([f0cee72](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f0cee72d811e4eacc6722a6da7401db14bb1e765))
* **api:** api update ([10ff15d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/10ff15d4f04e5a97d6a1b58398cea013f215a050))
* **api:** api update ([2113881](https://github.com/roarkhq/sdk-roark-analytics-node/commit/21138810b2a4f7b41240dc27ef5cd9d33a227c8a))
* **api:** api update ([bf54457](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bf54457a9187070f8535dd33640412a8629bc1ce))
* **api:** api update ([9e8d567](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9e8d5672a089e7ef536042ad4b3faa179e5227a6))
* **api:** api update ([57d1b1c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/57d1b1cb0293622cc70ae2e8cf45925399b2759d))

## 0.262.0 (2025-04-17)

Full Changelog: [v0.261.0...v0.262.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.261.0...v0.262.0)

### Features

* **api:** api update ([be19b55](https://github.com/roarkhq/sdk-roark-analytics-node/commit/be19b55ca3d13199d48566aeda9a3f99e2985102))
* **api:** api update ([a24f9af](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a24f9afb3f4a87a46750a8ec9cd83048398e2f4a))

## 0.261.0 (2025-04-15)

Full Changelog: [v0.260.0...v0.261.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.260.0...v0.261.0)

### Features

* **api:** api update ([fd81950](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fd81950cad3e06ec058ddbef983a54dee25639a2))
* **api:** api update ([bee579d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bee579dd84ace89b7244cf7fcdf266fbef789816))
* **api:** api update ([dd6090c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dd6090cc9581575d8bed3061186f32507bd947a4))

## 0.260.0 (2025-04-15)

Full Changelog: [v0.259.0...v0.260.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.259.0...v0.260.0)

### Features

* **api:** api update ([e307cc1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e307cc150785b130d3b000151c7fe4b1d2a3b205))


### Chores

* **client:** minor internal fixes ([4841b28](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4841b28b8d788c42c206b30593c61d552fa55c44))

## 0.259.0 (2025-04-15)

Full Changelog: [v0.258.0...v0.259.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.258.0...v0.259.0)

### Features

* **api:** api update ([ffc79b8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ffc79b80998f4d0240bd2763fbff1571d7d26b8c))
* **api:** api update ([a5e263b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a5e263b94f9b37e8186d80f7b3aaa19b7750e55e))
* **api:** api update ([b4b7c48](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b4b7c483fa04cb6668ad4211a2d5a2d0bf7f93db))
* **api:** api update ([723c07f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/723c07fbfc136ad4f4ebc6cbda988e729d022ba0))
* **api:** api update ([47ed0f3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/47ed0f367e0fc743496450c68cbe063467a187b8))
* **api:** api update ([af429b4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/af429b40e4b20313f46ea124bde695b98cffb595))

## 0.258.0 (2025-04-14)

Full Changelog: [v0.257.0...v0.258.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.257.0...v0.258.0)

### Features

* **api:** api update ([df751aa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/df751aa020b50722991b307ca96df4266b9dc3c1))
* **api:** api update ([ecd50dc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ecd50dc54f55825bdf3ea5cef39c88b7abaa8486))
* **api:** api update ([2c4b54d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2c4b54db1e1d6b66f900ad4e4b757830531d379b))
* **api:** api update ([9da3408](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9da34082ffc5927a21f7b358c2b2770393cab286))

## 0.257.0 (2025-04-12)

Full Changelog: [v0.256.0...v0.257.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.256.0...v0.257.0)

### Features

* **api:** api update ([48a313f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/48a313f2cec957f6ef6b4d12fe9b2b805ec5d08c))
* **api:** api update ([7bce5b3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7bce5b370ec0b60d8123b84bcec90a4777046609))

## 0.256.0 (2025-04-11)

Full Changelog: [v0.255.0...v0.256.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.255.0...v0.256.0)

### Features

* **api:** api update ([1417c13](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1417c1302e856263e0f976afa5e62b19356d7403))

## 0.255.0 (2025-04-10)

Full Changelog: [v0.254.0...v0.255.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.254.0...v0.255.0)

### Features

* **api:** api update ([bf109f0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bf109f085a9355d0b135359d0ecff1e020f64f3a))


### Chores

* **internal:** reduce CI branch coverage ([8a0605c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8a0605cb0e3dbc26f2311e585fb6c79c11ca8800))
* **internal:** upload builds and expand CI branch coverage ([e024e59](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e024e59fafabdb5be16d2d6778f5cd6a2db625ae))
* **tests:** improve enum examples ([#1000](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1000)) ([626f26a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/626f26a32f9d38c63303061c781cab0f0441bdc8))

## 0.254.0 (2025-04-08)

Full Changelog: [v0.253.0...v0.254.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.253.0...v0.254.0)

### Features

* **api:** api update ([#998](https://github.com/roarkhq/sdk-roark-analytics-node/issues/998)) ([df770b2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/df770b2080c0f17913f996711a25e0806700b794))

## 0.253.0 (2025-04-07)

Full Changelog: [v0.252.0...v0.253.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.252.0...v0.253.0)

### Features

* **api:** api update ([#995](https://github.com/roarkhq/sdk-roark-analytics-node/issues/995)) ([908d455](https://github.com/roarkhq/sdk-roark-analytics-node/commit/908d455f4fce425efe1546d78021163fcfec64c5))

## 0.252.0 (2025-04-07)

Full Changelog: [v0.251.0...v0.252.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.251.0...v0.252.0)

### Features

* **api:** api update ([#992](https://github.com/roarkhq/sdk-roark-analytics-node/issues/992)) ([1ef8481](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1ef84810e70ffd0b7bf2cc96b9b64945dfc8bad6))

## 0.251.0 (2025-04-07)

Full Changelog: [v0.250.0...v0.251.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.250.0...v0.251.0)

### Features

* **api:** api update ([#989](https://github.com/roarkhq/sdk-roark-analytics-node/issues/989)) ([0308a95](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0308a958907f7a41fc2a4c04a091624643e42ec0))

## 0.250.0 (2025-04-07)

Full Changelog: [v0.249.0...v0.250.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.249.0...v0.250.0)

### Features

* **api:** api update ([#986](https://github.com/roarkhq/sdk-roark-analytics-node/issues/986)) ([35eb630](https://github.com/roarkhq/sdk-roark-analytics-node/commit/35eb6309200700e9a20df785ce3c5e2fb3bb2ea7))

## 0.249.0 (2025-04-06)

Full Changelog: [v0.248.1...v0.249.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.248.1...v0.249.0)

### Features

* **api:** api update ([#984](https://github.com/roarkhq/sdk-roark-analytics-node/issues/984)) ([0bb9c1e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0bb9c1e40c2e68b5928fcde771a026946ce514b2))


### Bug Fixes

* **mcp:** remove unused tools.ts ([#982](https://github.com/roarkhq/sdk-roark-analytics-node/issues/982)) ([e034ab8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e034ab880258f1f2182cc5046de2bd975b7f00e3))

## 0.248.1 (2025-04-04)

Full Changelog: [v0.248.0...v0.248.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.248.0...v0.248.1)

### Bug Fixes

* **api:** improve type resolution when importing as a package ([#979](https://github.com/roarkhq/sdk-roark-analytics-node/issues/979)) ([27b89ad](https://github.com/roarkhq/sdk-roark-analytics-node/commit/27b89ad2d7223f773b73316b974bb194dd900933))

## 0.248.0 (2025-04-04)

Full Changelog: [v0.247.0...v0.248.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.247.0...v0.248.0)

### Features

* **api:** api update ([#976](https://github.com/roarkhq/sdk-roark-analytics-node/issues/976)) ([123a47b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/123a47b6f2d760db0cc7b0ec2a578695c40b75b8))

## 0.247.0 (2025-04-04)

Full Changelog: [v0.246.0...v0.247.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.246.0...v0.247.0)

### Features

* **api:** api update ([#973](https://github.com/roarkhq/sdk-roark-analytics-node/issues/973)) ([5687125](https://github.com/roarkhq/sdk-roark-analytics-node/commit/568712591ef9c7e10aa8889bc53ac2a1afd9c723))

## 0.246.0 (2025-04-03)

Full Changelog: [v0.245.0...v0.246.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.245.0...v0.246.0)

### Features

* **api:** api update ([#970](https://github.com/roarkhq/sdk-roark-analytics-node/issues/970)) ([6c297cb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6c297cbabe1c6209b35d7ac70b6e9258d4b5a931))

## 0.245.0 (2025-04-03)

Full Changelog: [v0.244.0...v0.245.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.244.0...v0.245.0)

### Features

* **api:** api update ([#967](https://github.com/roarkhq/sdk-roark-analytics-node/issues/967)) ([ad29b24](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ad29b24b0292dc4f5dca65a2286a2fa50022891d))

## 0.244.0 (2025-04-03)

Full Changelog: [v0.243.0...v0.244.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.243.0...v0.244.0)

### Features

* **api:** api update ([#965](https://github.com/roarkhq/sdk-roark-analytics-node/issues/965)) ([8ec95f6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8ec95f69e91f442b8bdf00e5278f5ad5abacf9f5))


### Chores

* **internal:** add aliases for Record and Array ([#963](https://github.com/roarkhq/sdk-roark-analytics-node/issues/963)) ([8e41643](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8e4164339f2ce461894f1e246ab4450f9aed9508))

## 0.243.0 (2025-04-03)

Full Changelog: [v0.242.0...v0.243.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.242.0...v0.243.0)

### Features

* **api:** api update ([#959](https://github.com/roarkhq/sdk-roark-analytics-node/issues/959)) ([6081315](https://github.com/roarkhq/sdk-roark-analytics-node/commit/60813153266228dd7a12136b4868c0be7e88d9af))


### Bug Fixes

* **client:** send `X-Stainless-Timeout` in seconds ([#961](https://github.com/roarkhq/sdk-roark-analytics-node/issues/961)) ([9c828ef](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9c828ef6266ec62e5c28f40f9b102a9889d6c8a3))

## 0.242.0 (2025-04-03)

Full Changelog: [v0.241.0...v0.242.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.241.0...v0.242.0)

### Features

* **api:** api update ([#956](https://github.com/roarkhq/sdk-roark-analytics-node/issues/956)) ([c6426f3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c6426f364297cd7865058d8fda23aedd4b944792))

## 0.241.0 (2025-04-03)

Full Changelog: [v0.240.0...v0.241.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.240.0...v0.241.0)

### Features

* **api:** api update ([#953](https://github.com/roarkhq/sdk-roark-analytics-node/issues/953)) ([5062b10](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5062b10399d9497c7253f09a320bd60aeb0a14a9))

## 0.240.0 (2025-04-03)

Full Changelog: [v0.239.0...v0.240.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.239.0...v0.240.0)

### Features

* **api:** api update ([#950](https://github.com/roarkhq/sdk-roark-analytics-node/issues/950)) ([24a06df](https://github.com/roarkhq/sdk-roark-analytics-node/commit/24a06df0eee67c6777439df0c4836d63ab466bd1))

## 0.239.0 (2025-04-02)

Full Changelog: [v0.238.0...v0.239.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.238.0...v0.239.0)

### Features

* **api:** api update ([#947](https://github.com/roarkhq/sdk-roark-analytics-node/issues/947)) ([33995a0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/33995a0ed4236684c34da38a73e9b8ca8142be0f))

## 0.238.0 (2025-04-02)

Full Changelog: [v0.237.0...v0.238.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.237.0...v0.238.0)

### Features

* **api:** api update ([#944](https://github.com/roarkhq/sdk-roark-analytics-node/issues/944)) ([412c182](https://github.com/roarkhq/sdk-roark-analytics-node/commit/412c182dd7d8761a56470b6707311a9bf2b02e83))

## 0.237.0 (2025-04-02)

Full Changelog: [v0.236.0...v0.237.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.236.0...v0.237.0)

### Features

* **api:** api update ([#941](https://github.com/roarkhq/sdk-roark-analytics-node/issues/941)) ([ef13908](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ef139082e4a7c1d97433c7f4e5e95f9ab716fd31))

## 0.236.0 (2025-04-02)

Full Changelog: [v0.235.0...v0.236.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.235.0...v0.236.0)

### Features

* **api:** api update ([#938](https://github.com/roarkhq/sdk-roark-analytics-node/issues/938)) ([3b3270f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3b3270f02a9afd8b27e8eedd780c19452ec9b756))

## 0.235.0 (2025-04-02)

Full Changelog: [v0.234.0...v0.235.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.234.0...v0.235.0)

### Features

* **api:** api update ([#935](https://github.com/roarkhq/sdk-roark-analytics-node/issues/935)) ([0694e90](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0694e9036d2a42466fc2ac3530e8af4396f06bec))

## 0.234.0 (2025-04-01)

Full Changelog: [v0.233.0...v0.234.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.233.0...v0.234.0)

### Features

* **api:** api update ([#932](https://github.com/roarkhq/sdk-roark-analytics-node/issues/932)) ([bba9754](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bba9754819ecee70bbf4125451223252958708e4))

## 0.233.0 (2025-03-29)

Full Changelog: [v0.232.0...v0.233.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.232.0...v0.233.0)

### Features

* **api:** api update ([#929](https://github.com/roarkhq/sdk-roark-analytics-node/issues/929)) ([7c75953](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7c759530e22c3d7802eeab7d5e15a03e0306f325))

## 0.232.0 (2025-03-29)

Full Changelog: [v0.231.0...v0.232.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.231.0...v0.232.0)

### Features

* **api:** api update ([#926](https://github.com/roarkhq/sdk-roark-analytics-node/issues/926)) ([c503464](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c503464fcb1926e5e29cb5141a5ad363b95158b9))

## 0.231.0 (2025-03-28)

Full Changelog: [v0.230.1...v0.231.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.230.1...v0.231.0)

### Features

* **api:** api update ([#923](https://github.com/roarkhq/sdk-roark-analytics-node/issues/923)) ([b47bdf3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b47bdf3797891e1400526b44704f93db479225cd))

## 0.230.1 (2025-03-28)

Full Changelog: [v0.230.0...v0.230.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.230.0...v0.230.1)

### Bug Fixes

* **internal:** work around https://github.com/vercel/next.js/issues/76881 ([#920](https://github.com/roarkhq/sdk-roark-analytics-node/issues/920)) ([9eccea1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9eccea172270cea98eabc75075e51b9b22046f9b))

## 0.230.0 (2025-03-26)

Full Changelog: [v0.229.0...v0.230.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.229.0...v0.230.0)

### Features

* **api:** api update ([#917](https://github.com/roarkhq/sdk-roark-analytics-node/issues/917)) ([301882f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/301882f3ddb4cb73d976561f8207cebfcc7dc964))

## 0.229.0 (2025-03-26)

Full Changelog: [v0.228.0...v0.229.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.228.0...v0.229.0)

### Features

* **api:** api update ([#914](https://github.com/roarkhq/sdk-roark-analytics-node/issues/914)) ([b5d2af5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b5d2af578fa9f2b95da4794f5b0002318133318d))

## 0.228.0 (2025-03-26)

Full Changelog: [v0.227.0...v0.228.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.227.0...v0.228.0)

### Features

* **api:** api update ([#911](https://github.com/roarkhq/sdk-roark-analytics-node/issues/911)) ([5f6410b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5f6410b011c32b53b7d300af301b3ed815143e45))

## 0.227.0 (2025-03-25)

Full Changelog: [v0.226.0...v0.227.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.226.0...v0.227.0)

### Features

* **api:** api update ([#907](https://github.com/roarkhq/sdk-roark-analytics-node/issues/907)) ([43973c6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/43973c6bb7faadfbb4428af696363f4ec8689fed))
* **api:** api update ([#909](https://github.com/roarkhq/sdk-roark-analytics-node/issues/909)) ([5f8c717](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5f8c717566b06b9fcdcb46ad01b54b9d0da45cde))

## 0.226.0 (2025-03-25)

Full Changelog: [v0.225.0...v0.226.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.225.0...v0.226.0)

### Features

* **api:** api update ([#904](https://github.com/roarkhq/sdk-roark-analytics-node/issues/904)) ([0b14831](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0b148311ead1e0342fe551e7e552fa62e25c3264))

## 0.225.0 (2025-03-25)

Full Changelog: [v0.224.0...v0.225.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.224.0...v0.225.0)

### Features

* **api:** api update ([#901](https://github.com/roarkhq/sdk-roark-analytics-node/issues/901)) ([fdf104c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fdf104ca11fc60557c6e10e31021a33866e92e8d))

## 0.224.0 (2025-03-23)

Full Changelog: [v0.223.1...v0.224.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.223.1...v0.224.0)

### Features

* **api:** api update ([#898](https://github.com/roarkhq/sdk-roark-analytics-node/issues/898)) ([cbb7a86](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cbb7a8670ee0c6a2871cbaea51e3f98afafa9a54))

## 0.223.1 (2025-03-22)

Full Changelog: [v0.223.0...v0.223.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.223.0...v0.223.1)

### Bug Fixes

* avoid type error in certain environments ([#895](https://github.com/roarkhq/sdk-roark-analytics-node/issues/895)) ([8264168](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8264168d100c89f750cdd34f91264facefb40db5))

## 0.223.0 (2025-03-21)

Full Changelog: [v0.222.0...v0.223.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.222.0...v0.223.0)

### Features

* **api:** api update ([#892](https://github.com/roarkhq/sdk-roark-analytics-node/issues/892)) ([4782229](https://github.com/roarkhq/sdk-roark-analytics-node/commit/478222986802d707bcda42a91ab1cef4ebbd6ac9))

## 0.222.0 (2025-03-20)

Full Changelog: [v0.221.0...v0.222.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.221.0...v0.222.0)

### Features

* **api:** api update ([#889](https://github.com/roarkhq/sdk-roark-analytics-node/issues/889)) ([db57e3d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/db57e3d0184cd6bdadbcde097a7be15f76a5a33d))

## 0.221.0 (2025-03-20)

Full Changelog: [v0.220.0...v0.221.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.220.0...v0.221.0)

### Features

* **api:** api update ([#886](https://github.com/roarkhq/sdk-roark-analytics-node/issues/886)) ([d81d6ad](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d81d6ad21b2f3033b63ad75ec52f1f3c6a96cde9))

## 0.220.0 (2025-03-20)

Full Changelog: [v0.219.0...v0.220.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.219.0...v0.220.0)

### Features

* **api:** api update ([#883](https://github.com/roarkhq/sdk-roark-analytics-node/issues/883)) ([89fd724](https://github.com/roarkhq/sdk-roark-analytics-node/commit/89fd724c5f470bcac0e6fec9befe5f06a5f7c175))

## 0.219.0 (2025-03-20)

Full Changelog: [v0.218.0...v0.219.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.218.0...v0.219.0)

### Features

* **api:** api update ([#880](https://github.com/roarkhq/sdk-roark-analytics-node/issues/880)) ([ed9bc83](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ed9bc8357830bbdac9516681b2d8a63e439fb3de))

## 0.218.0 (2025-03-20)

Full Changelog: [v0.217.0...v0.218.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.217.0...v0.218.0)

### Features

* **api:** api update ([#878](https://github.com/roarkhq/sdk-roark-analytics-node/issues/878)) ([339dfb3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/339dfb3077b865694ef49e7228e69b26d7b4ec3d))


### Chores

* **exports:** cleaner resource index imports ([#875](https://github.com/roarkhq/sdk-roark-analytics-node/issues/875)) ([f51b6dd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f51b6ddd327988f04671af419ce7be57ac3030be))
* **exports:** stop using path fallbacks ([#877](https://github.com/roarkhq/sdk-roark-analytics-node/issues/877)) ([9bd72ef](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9bd72ef7dd3df245a942fbf7eae799fa4c8b5103))

## 0.217.0 (2025-03-20)

Full Changelog: [v0.216.0...v0.217.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.216.0...v0.217.0)

### Features

* **api:** api update ([#872](https://github.com/roarkhq/sdk-roark-analytics-node/issues/872)) ([4658d49](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4658d49ace8d04bd0852f5ae33831e5fc57df154))

## 0.216.0 (2025-03-19)

Full Changelog: [v0.215.0...v0.216.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.215.0...v0.216.0)

### Features

* **api:** api update ([#869](https://github.com/roarkhq/sdk-roark-analytics-node/issues/869)) ([3155310](https://github.com/roarkhq/sdk-roark-analytics-node/commit/315531052cb18bcc4361415f29bd88bfb803b163))

## 0.215.0 (2025-03-19)

Full Changelog: [v0.214.0...v0.215.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.214.0...v0.215.0)

### Features

* **api:** api update ([#866](https://github.com/roarkhq/sdk-roark-analytics-node/issues/866)) ([b7b2d5d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b7b2d5de64f04e72b51df0a53e97565422aa3bc8))

## 0.214.0 (2025-03-19)

Full Changelog: [v0.213.0...v0.214.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.213.0...v0.214.0)

### Features

* **api:** api update ([#863](https://github.com/roarkhq/sdk-roark-analytics-node/issues/863)) ([6328e25](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6328e2523fe93dd59a808e430e3f62d68b1bee57))

## 0.213.0 (2025-03-18)

Full Changelog: [v0.212.0...v0.213.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.212.0...v0.213.0)

### Features

* **api:** api update ([#860](https://github.com/roarkhq/sdk-roark-analytics-node/issues/860)) ([20f7eec](https://github.com/roarkhq/sdk-roark-analytics-node/commit/20f7eec23fc3487d9d52be2575fcc89a0e899bd8))

## 0.212.0 (2025-03-18)

Full Changelog: [v0.211.0...v0.212.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.211.0...v0.212.0)

### Features

* **api:** api update ([#857](https://github.com/roarkhq/sdk-roark-analytics-node/issues/857)) ([13313da](https://github.com/roarkhq/sdk-roark-analytics-node/commit/13313daff8136de3d3a6313689fb845abb8e23b4))

## 0.211.0 (2025-03-18)

Full Changelog: [v0.210.0...v0.211.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.210.0...v0.211.0)

### Features

* **api:** api update ([#854](https://github.com/roarkhq/sdk-roark-analytics-node/issues/854)) ([dacaf83](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dacaf834941f602a78b0decc2af79acac4a3749b))

## 0.210.0 (2025-03-17)

Full Changelog: [v0.209.0...v0.210.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.209.0...v0.210.0)

### Features

* **api:** api update ([#851](https://github.com/roarkhq/sdk-roark-analytics-node/issues/851)) ([f59351c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f59351ca857cdb3daa394fb9909ff863303bc82c))

## 0.209.0 (2025-03-17)

Full Changelog: [v0.208.0...v0.209.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.208.0...v0.209.0)

### Features

* **api:** api update ([#848](https://github.com/roarkhq/sdk-roark-analytics-node/issues/848)) ([76d013a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/76d013afbc427b69cbeac31f3f17f8d6a013583f))

## 0.208.0 (2025-03-17)

Full Changelog: [v0.207.0...v0.208.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.207.0...v0.208.0)

### Features

* **api:** api update ([#845](https://github.com/roarkhq/sdk-roark-analytics-node/issues/845)) ([6d68c36](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6d68c36d516b9931f63d56cc3c759b5853dd7a5a))

## 0.207.0 (2025-03-17)

Full Changelog: [v0.206.0...v0.207.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.206.0...v0.207.0)

### Features

* **api:** api update ([#842](https://github.com/roarkhq/sdk-roark-analytics-node/issues/842)) ([0a52050](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0a52050bedc4f53648e5d9141eadbe49a6e4b7e8))

## 0.206.0 (2025-03-17)

Full Changelog: [v0.205.0...v0.206.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.205.0...v0.206.0)

### Features

* **api:** api update ([#839](https://github.com/roarkhq/sdk-roark-analytics-node/issues/839)) ([90dbfe5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/90dbfe5bbff89cfd59cd24dc83fcc16b48ba5985))

## 0.205.0 (2025-03-17)

Full Changelog: [v0.204.0...v0.205.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.204.0...v0.205.0)

### Features

* **api:** api update ([#836](https://github.com/roarkhq/sdk-roark-analytics-node/issues/836)) ([88f0c73](https://github.com/roarkhq/sdk-roark-analytics-node/commit/88f0c7399ab47eabfd812d563586e09decdab547))

## 0.204.0 (2025-03-17)

Full Changelog: [v0.203.0...v0.204.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.203.0...v0.204.0)

### Features

* **api:** api update ([#833](https://github.com/roarkhq/sdk-roark-analytics-node/issues/833)) ([9066e8d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9066e8d8453eb423c612a2abd8a29d7e578a566b))

## 0.203.0 (2025-03-17)

Full Changelog: [v0.202.0...v0.203.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.202.0...v0.203.0)

### Features

* **api:** api update ([#830](https://github.com/roarkhq/sdk-roark-analytics-node/issues/830)) ([5aa801e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5aa801e0ada3fcb860cb8984a315f36b3182d501))

## 0.202.0 (2025-03-17)

Full Changelog: [v0.201.0...v0.202.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.201.0...v0.202.0)

### Features

* **api:** api update ([#827](https://github.com/roarkhq/sdk-roark-analytics-node/issues/827)) ([a859ee1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a859ee11d36e7e6b2221e2f6365048f941afe443))

## 0.201.0 (2025-03-17)

Full Changelog: [v0.200.0...v0.201.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.200.0...v0.201.0)

### Features

* **api:** api update ([#824](https://github.com/roarkhq/sdk-roark-analytics-node/issues/824)) ([71a0e36](https://github.com/roarkhq/sdk-roark-analytics-node/commit/71a0e36b4651bbb1d0e9cdf9352de6d4da32c8f4))

## 0.200.0 (2025-03-17)

Full Changelog: [v0.199.0...v0.200.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.199.0...v0.200.0)

### Features

* **api:** api update ([#821](https://github.com/roarkhq/sdk-roark-analytics-node/issues/821)) ([764fcb5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/764fcb5bbbe99a87fabeddefbf9b939e58caf212))

## 0.199.0 (2025-03-17)

Full Changelog: [v0.198.0...v0.199.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.198.0...v0.199.0)

### Features

* **api:** api update ([#818](https://github.com/roarkhq/sdk-roark-analytics-node/issues/818)) ([72d3295](https://github.com/roarkhq/sdk-roark-analytics-node/commit/72d3295c65c5022e4728d0b9586e928876708fbc))

## 0.198.0 (2025-03-17)

Full Changelog: [v0.197.0...v0.198.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.197.0...v0.198.0)

### Features

* **api:** api update ([#815](https://github.com/roarkhq/sdk-roark-analytics-node/issues/815)) ([7767634](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7767634c10fe4b4e5847de419efd251f7374c4c9))

## 0.197.0 (2025-03-16)

Full Changelog: [v0.196.0...v0.197.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.196.0...v0.197.0)

### Features

* **api:** api update ([#812](https://github.com/roarkhq/sdk-roark-analytics-node/issues/812)) ([f84bc64](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f84bc64dad777298d7aae5b0a6f90d12b17c5213))

## 0.196.0 (2025-03-16)

Full Changelog: [v0.195.0...v0.196.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.195.0...v0.196.0)

### Features

* **api:** api update ([#809](https://github.com/roarkhq/sdk-roark-analytics-node/issues/809)) ([2974853](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2974853d3ecef60b0f84602f2482bd7a1ff63ccc))

## 0.195.0 (2025-03-16)

Full Changelog: [v0.194.0...v0.195.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.194.0...v0.195.0)

### Features

* **api:** api update ([#806](https://github.com/roarkhq/sdk-roark-analytics-node/issues/806)) ([726fa81](https://github.com/roarkhq/sdk-roark-analytics-node/commit/726fa81db806aba35246a3d9dfb26c59fb166951))

## 0.194.0 (2025-03-16)

Full Changelog: [v0.193.0...v0.194.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.193.0...v0.194.0)

### Features

* **api:** api update ([#803](https://github.com/roarkhq/sdk-roark-analytics-node/issues/803)) ([ec397dc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ec397dc115ff06f0b820ec1b4e6b977d50071bf5))

## 0.193.0 (2025-03-16)

Full Changelog: [v0.192.0...v0.193.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.192.0...v0.193.0)

### Features

* **api:** api update ([#800](https://github.com/roarkhq/sdk-roark-analytics-node/issues/800)) ([6d80cd1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6d80cd1af8389520404b628d4536a1fb993b428c))

## 0.192.0 (2025-03-16)

Full Changelog: [v0.191.0...v0.192.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.191.0...v0.192.0)

### Features

* **api:** api update ([#797](https://github.com/roarkhq/sdk-roark-analytics-node/issues/797)) ([30e5511](https://github.com/roarkhq/sdk-roark-analytics-node/commit/30e5511400431bfcb97369f982bb0157b853b517))

## 0.191.0 (2025-03-16)

Full Changelog: [v0.190.0...v0.191.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.190.0...v0.191.0)

### Features

* **api:** api update ([#794](https://github.com/roarkhq/sdk-roark-analytics-node/issues/794)) ([387ebc6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/387ebc636e3a500743809da2d2c56033b0c4c332))

## 0.190.0 (2025-03-15)

Full Changelog: [v0.189.0...v0.190.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.189.0...v0.190.0)

### Features

* **api:** api update ([#791](https://github.com/roarkhq/sdk-roark-analytics-node/issues/791)) ([18dbadf](https://github.com/roarkhq/sdk-roark-analytics-node/commit/18dbadf1809e39170e5e40311ba007f218b759a7))

## 0.189.0 (2025-03-14)

Full Changelog: [v0.188.0...v0.189.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.188.0...v0.189.0)

### Features

* **api:** api update ([#788](https://github.com/roarkhq/sdk-roark-analytics-node/issues/788)) ([64ea397](https://github.com/roarkhq/sdk-roark-analytics-node/commit/64ea3976a80bdb2bdef5b688ca98602ef5cb2b8f))

## 0.188.0 (2025-03-14)

Full Changelog: [v0.187.0...v0.188.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.187.0...v0.188.0)

### Features

* **api:** api update ([#785](https://github.com/roarkhq/sdk-roark-analytics-node/issues/785)) ([3bd3849](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3bd3849209b96f065abb910f0b722a076815ef6b))

## 0.187.0 (2025-03-14)

Full Changelog: [v0.186.0...v0.187.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.186.0...v0.187.0)

### Features

* **api:** api update ([#783](https://github.com/roarkhq/sdk-roark-analytics-node/issues/783)) ([eddc5f3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/eddc5f3d7ca445fb7f280ef24c1c3638b03e60aa))


### Chores

* **internal:** remove extra empty newlines ([#781](https://github.com/roarkhq/sdk-roark-analytics-node/issues/781)) ([207e68e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/207e68ef042785e095122a6367b904dc79ed08d5))

## 0.186.0 (2025-03-13)

Full Changelog: [v0.185.0...v0.186.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.185.0...v0.186.0)

### Features

* **api:** api update ([#778](https://github.com/roarkhq/sdk-roark-analytics-node/issues/778)) ([88ae1cb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/88ae1cb14a9345df54f9a23a85a73b6574e41f9a))

## 0.185.0 (2025-03-12)

Full Changelog: [v0.184.0...v0.185.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.184.0...v0.185.0)

### Features

* **api:** api update ([#775](https://github.com/roarkhq/sdk-roark-analytics-node/issues/775)) ([86e03be](https://github.com/roarkhq/sdk-roark-analytics-node/commit/86e03bed317c8b542ac4d03fbd86eeb42d37326d))

## 0.184.0 (2025-03-11)

Full Changelog: [v0.183.0...v0.184.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.183.0...v0.184.0)

### Features

* add SKIP_BREW env var to ./scripts/bootstrap ([#767](https://github.com/roarkhq/sdk-roark-analytics-node/issues/767)) ([ce40f9a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ce40f9a1f14de0672307d0de32e2c5b688386647))
* **api:** api update ([#745](https://github.com/roarkhq/sdk-roark-analytics-node/issues/745)) ([401b83d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/401b83df4416bfd88c20f6346979dd5a5c2d4843))
* **api:** api update ([#746](https://github.com/roarkhq/sdk-roark-analytics-node/issues/746)) ([dc138fc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dc138fcc3279168653172f4b2ce73bce52cd6ac9))
* **api:** api update ([#747](https://github.com/roarkhq/sdk-roark-analytics-node/issues/747)) ([30444d5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/30444d5fe28b0d75a8e553df19fbf4b5b48d7148))
* **api:** api update ([#748](https://github.com/roarkhq/sdk-roark-analytics-node/issues/748)) ([3eb29a6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3eb29a6a17f91a64d19da62ec79fe5351c052720))
* **api:** api update ([#749](https://github.com/roarkhq/sdk-roark-analytics-node/issues/749)) ([1f09e92](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1f09e92db06fb260b27eed6b64033d3ae1e8a3b9))
* **api:** api update ([#750](https://github.com/roarkhq/sdk-roark-analytics-node/issues/750)) ([0630dc9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0630dc9297afd775afb40cb0d1f5ad85f9e1c61b))
* **api:** api update ([#751](https://github.com/roarkhq/sdk-roark-analytics-node/issues/751)) ([30f11bc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/30f11bc080d0fae1934961b5a80efd971b0d09b1))
* **api:** api update ([#752](https://github.com/roarkhq/sdk-roark-analytics-node/issues/752)) ([1c38478](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1c384789919188349717a4d669a8ffc0fc09032c))
* **api:** api update ([#753](https://github.com/roarkhq/sdk-roark-analytics-node/issues/753)) ([eccd439](https://github.com/roarkhq/sdk-roark-analytics-node/commit/eccd439dae357b51f0928ccb612fce55ac88e982))
* **api:** api update ([#754](https://github.com/roarkhq/sdk-roark-analytics-node/issues/754)) ([6bb356b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6bb356b0950a97105588ff3b3be3fa99493d61c0))
* **api:** api update ([#755](https://github.com/roarkhq/sdk-roark-analytics-node/issues/755)) ([c9c6aa8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c9c6aa8abc586683b0a5811bd2d4698fe3836a1f))
* **api:** api update ([#756](https://github.com/roarkhq/sdk-roark-analytics-node/issues/756)) ([09473eb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/09473eb75ae714b246ecd26b0b7716376db7b71c))
* **api:** api update ([#757](https://github.com/roarkhq/sdk-roark-analytics-node/issues/757)) ([accfd2a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/accfd2a221b97ec357dc54c3ccc2df5534256904))
* **api:** api update ([#758](https://github.com/roarkhq/sdk-roark-analytics-node/issues/758)) ([be1bf7a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/be1bf7a4bb905ce528c034456c5c8d5cf36bcdb0))
* **api:** api update ([#759](https://github.com/roarkhq/sdk-roark-analytics-node/issues/759)) ([d8f249c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d8f249cb64a6624b24bc2032ba0b2cc226b77dbe))
* **api:** api update ([#760](https://github.com/roarkhq/sdk-roark-analytics-node/issues/760)) ([e196b1a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e196b1ae0cb2c5ac6c71849aa2545ee28e044628))
* **api:** api update ([#761](https://github.com/roarkhq/sdk-roark-analytics-node/issues/761)) ([03b5fbe](https://github.com/roarkhq/sdk-roark-analytics-node/commit/03b5fbed8bb6235cded0599cd7bded9e47c4b9b9))
* **api:** api update ([#762](https://github.com/roarkhq/sdk-roark-analytics-node/issues/762)) ([b5d44c6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b5d44c69c4e78a5ce74097dd7806fcc464d5433a))
* **api:** api update ([#763](https://github.com/roarkhq/sdk-roark-analytics-node/issues/763)) ([19c57fe](https://github.com/roarkhq/sdk-roark-analytics-node/commit/19c57fe4508ea7792b6e395b560ecde0db097c00))
* **api:** api update ([#764](https://github.com/roarkhq/sdk-roark-analytics-node/issues/764)) ([23309a5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/23309a50a0facfdf68906ed3fb76be8a4014f6cb))
* **api:** api update ([#765](https://github.com/roarkhq/sdk-roark-analytics-node/issues/765)) ([b80a228](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b80a22826218f6f7dc9dfd5e567f8aff62d2d21b))
* **api:** api update ([#766](https://github.com/roarkhq/sdk-roark-analytics-node/issues/766)) ([7b32541](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7b32541fd19a9eaa1c035518e365d22cc69dbb37))
* **api:** api update ([#769](https://github.com/roarkhq/sdk-roark-analytics-node/issues/769)) ([5d006bc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5d006bc069520791606d5eeff78f6d6c437e1f7a))
* **api:** api update ([#770](https://github.com/roarkhq/sdk-roark-analytics-node/issues/770)) ([ab3bd94](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ab3bd948ffa9caf5ce7a84c64f1ca92f1ff1b1e5))
* **client:** accept RFC6838 JSON content types ([#768](https://github.com/roarkhq/sdk-roark-analytics-node/issues/768)) ([b25f716](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b25f716146c7195307e3bf1d6e79037cca4e0789))

## 0.183.0 (2025-03-11)

Full Changelog: [v0.182.0...v0.183.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.182.0...v0.183.0)

### Features

* **api:** api update ([#738](https://github.com/roarkhq/sdk-roark-analytics-node/issues/738)) ([d52af7e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d52af7edaabc0acf3d96f9f606038a75e4953ca3))
* **api:** api update ([#740](https://github.com/roarkhq/sdk-roark-analytics-node/issues/740)) ([ca079da](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ca079dab82591105d725f341b483ff2c8d22a007))
* **api:** api update ([#741](https://github.com/roarkhq/sdk-roark-analytics-node/issues/741)) ([d828fef](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d828fefbc65ce639233b9c27b6da89479f1b7eb7))
* **api:** api update ([#742](https://github.com/roarkhq/sdk-roark-analytics-node/issues/742)) ([56b79de](https://github.com/roarkhq/sdk-roark-analytics-node/commit/56b79de6670b9ece1c5a0093e36eb24fee5d80d7))
* **api:** api update ([#743](https://github.com/roarkhq/sdk-roark-analytics-node/issues/743)) ([b87f7e6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b87f7e667516db6774e4794c49ff46eaf5f5c99d))

## 0.182.0 (2025-03-02)

Full Changelog: [v0.181.0...v0.182.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.181.0...v0.182.0)

### Features

* **api:** api update ([#734](https://github.com/roarkhq/sdk-roark-analytics-node/issues/734)) ([22e779f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/22e779fa1ec4dfa65722d0b887e5e50673831f02))

## 0.181.0 (2025-03-02)

Full Changelog: [v0.180.0...v0.181.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.180.0...v0.181.0)

### Features

* **api:** api update ([#731](https://github.com/roarkhq/sdk-roark-analytics-node/issues/731)) ([c0f8f4b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c0f8f4b5ebf078cc38c881aedfe49b310b7da718))

## 0.180.0 (2025-03-02)

Full Changelog: [v0.179.0...v0.180.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.179.0...v0.180.0)

### Features

* **api:** api update ([#728](https://github.com/roarkhq/sdk-roark-analytics-node/issues/728)) ([5a625e8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5a625e8991086515664e128196a7aba862dacda7))

## 0.179.0 (2025-03-02)

Full Changelog: [v0.178.0...v0.179.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.178.0...v0.179.0)

### Features

* **api:** api update ([#725](https://github.com/roarkhq/sdk-roark-analytics-node/issues/725)) ([5b05cf7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5b05cf712681037257b0cdd3abafa4c2e728182e))

## 0.178.0 (2025-03-02)

Full Changelog: [v0.177.0...v0.178.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.177.0...v0.178.0)

### Features

* **api:** api update ([#722](https://github.com/roarkhq/sdk-roark-analytics-node/issues/722)) ([f96d2bc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f96d2bcb9bd4098784783ebfed2616d5a9d01463))

## 0.177.0 (2025-03-02)

Full Changelog: [v0.176.0...v0.177.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.176.0...v0.177.0)

### Features

* **api:** api update ([#719](https://github.com/roarkhq/sdk-roark-analytics-node/issues/719)) ([665ab41](https://github.com/roarkhq/sdk-roark-analytics-node/commit/665ab419d66ae57200c89b9d92eae5e996fb2b8f))

## 0.176.0 (2025-03-02)

Full Changelog: [v0.175.0...v0.176.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.175.0...v0.176.0)

### Features

* **api:** api update ([#716](https://github.com/roarkhq/sdk-roark-analytics-node/issues/716)) ([5b244fd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5b244fdfa798e548615dbc0bcc824500fc0b486f))

## 0.175.0 (2025-03-02)

Full Changelog: [v0.174.0...v0.175.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.174.0...v0.175.0)

### Features

* **api:** api update ([#713](https://github.com/roarkhq/sdk-roark-analytics-node/issues/713)) ([e8af7df](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e8af7df5538f3eb38f6f13ff0692688b1528609f))

## 0.174.0 (2025-03-02)

Full Changelog: [v0.173.0...v0.174.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.173.0...v0.174.0)

### Features

* **api:** api update ([#710](https://github.com/roarkhq/sdk-roark-analytics-node/issues/710)) ([95e0978](https://github.com/roarkhq/sdk-roark-analytics-node/commit/95e0978cc46e6ba2a957e16bc9de637b0f9c4f89))

## 0.173.0 (2025-03-02)

Full Changelog: [v0.172.0...v0.173.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.172.0...v0.173.0)

### Features

* **api:** api update ([#561](https://github.com/roarkhq/sdk-roark-analytics-node/issues/561)) ([5bf90aa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5bf90aa4850dd08173b3802423ca69c99e192b0d))
* **api:** api update ([#708](https://github.com/roarkhq/sdk-roark-analytics-node/issues/708)) ([f3250fa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f3250fa46893065ee4e6bfcc52cf40303383cffb))


### Chores

* remove custom code ([6fbf010](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6fbf010a6c51fdd63af33a9b0e4665686e05a9c7))

## 0.172.0 (2025-02-24)

Full Changelog: [v0.171.0...v0.172.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.171.0...v0.172.0)

### Features

* Create dependabot.yml ([1ea45ca](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1ea45ca9a5051df4e0a371508f8a049cbeb77975))

## 0.171.0 (2025-02-16)

Full Changelog: [v0.170.0...v0.171.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.170.0...v0.171.0)

### Features

* **api:** api update ([#555](https://github.com/roarkhq/sdk-roark-analytics-node/issues/555)) ([c32d0ba](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c32d0ba62ff45a82a5d3fd9bb43c99bff39356d3))

## 0.170.0 (2025-02-16)

Full Changelog: [v0.169.0...v0.170.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.169.0...v0.170.0)

### Features

* **api:** api update ([#552](https://github.com/roarkhq/sdk-roark-analytics-node/issues/552)) ([fa60bd8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fa60bd85d14c49fb0c494c3af2904d74f75a07d7))

## 0.169.0 (2025-02-16)

Full Changelog: [v0.168.0...v0.169.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.168.0...v0.169.0)

### Features

* **api:** api update ([#549](https://github.com/roarkhq/sdk-roark-analytics-node/issues/549)) ([42f4d93](https://github.com/roarkhq/sdk-roark-analytics-node/commit/42f4d93a933eece711f8faaa89857d5bb0a456c5))

## 0.168.0 (2025-02-16)

Full Changelog: [v0.167.0...v0.168.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.167.0...v0.168.0)

### Features

* **api:** api update ([#546](https://github.com/roarkhq/sdk-roark-analytics-node/issues/546)) ([664db95](https://github.com/roarkhq/sdk-roark-analytics-node/commit/664db9543bcca57bf192be475ccaf30053db75d7))

## 0.167.0 (2025-02-16)

Full Changelog: [v0.166.0...v0.167.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.166.0...v0.167.0)

### Features

* **api:** api update ([#543](https://github.com/roarkhq/sdk-roark-analytics-node/issues/543)) ([e8993bd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e8993bdb9f9de0b62db34382aea4281ddb6fb686))

## 0.166.0 (2025-02-16)

Full Changelog: [v0.165.0...v0.166.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.165.0...v0.166.0)

### Features

* **api:** api update ([#540](https://github.com/roarkhq/sdk-roark-analytics-node/issues/540)) ([d7186c6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d7186c6270fad877f6266f80d7da0aa082967860))

## 0.165.0 (2025-02-16)

Full Changelog: [v0.164.0...v0.165.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.164.0...v0.165.0)

### Features

* **api:** api update ([#537](https://github.com/roarkhq/sdk-roark-analytics-node/issues/537)) ([d8478b0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d8478b0a49fdf1b45305977013e571dd918f9ad9))

## 0.164.0 (2025-02-16)

Full Changelog: [v0.163.0...v0.164.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.163.0...v0.164.0)

### Features

* **api:** api update ([#534](https://github.com/roarkhq/sdk-roark-analytics-node/issues/534)) ([d63162a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d63162aa2773bf88322520d2b43cd2be5337d858))

## 0.163.0 (2025-02-16)

Full Changelog: [v0.162.0...v0.163.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.162.0...v0.163.0)

### Features

* **api:** api update ([#531](https://github.com/roarkhq/sdk-roark-analytics-node/issues/531)) ([551a58e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/551a58ed14d40ce22795dc9b2d7fe63132707dab))

## 0.162.0 (2025-02-16)

Full Changelog: [v0.161.0...v0.162.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.161.0...v0.162.0)

### Features

* **api:** api update ([#528](https://github.com/roarkhq/sdk-roark-analytics-node/issues/528)) ([b1058f3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b1058f36430124c5801c9928ae194a1afa57993e))

## 0.161.0 (2025-02-16)

Full Changelog: [v0.160.0...v0.161.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.160.0...v0.161.0)

### Features

* **api:** api update ([#525](https://github.com/roarkhq/sdk-roark-analytics-node/issues/525)) ([0c8ad67](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0c8ad6757c76da0555e77ae505fb325650e4e679))

## 0.160.0 (2025-02-16)

Full Changelog: [v0.159.0...v0.160.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.159.0...v0.160.0)

### Features

* **api:** api update ([#522](https://github.com/roarkhq/sdk-roark-analytics-node/issues/522)) ([11a2000](https://github.com/roarkhq/sdk-roark-analytics-node/commit/11a20008aba656fc74e3485bf15ec6a5a4054383))

## 0.159.0 (2025-02-16)

Full Changelog: [v0.158.0...v0.159.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.158.0...v0.159.0)

### Features

* **api:** api update ([#519](https://github.com/roarkhq/sdk-roark-analytics-node/issues/519)) ([7eed20a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7eed20a10e685c3d038d2b5872b1830d8794c233))

## 0.158.0 (2025-02-16)

Full Changelog: [v0.157.0...v0.158.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.157.0...v0.158.0)

### Features

* **api:** api update ([#516](https://github.com/roarkhq/sdk-roark-analytics-node/issues/516)) ([4d49d2d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4d49d2d1fb9052251442acbe82891410cf597b86))

## 0.157.0 (2025-02-16)

Full Changelog: [v0.156.0...v0.157.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.156.0...v0.157.0)

### Features

* **api:** api update ([#513](https://github.com/roarkhq/sdk-roark-analytics-node/issues/513)) ([061229a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/061229a9f2908bec40f7ff71f8236ebc8db3188c))

## 0.156.0 (2025-02-16)

Full Changelog: [v0.155.0...v0.156.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.155.0...v0.156.0)

### Features

* **api:** api update ([#510](https://github.com/roarkhq/sdk-roark-analytics-node/issues/510)) ([d87d19e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d87d19ed23e54d2b54ae45dda76f1f8e8fc6fb82))

## 0.155.0 (2025-02-15)

Full Changelog: [v0.154.0...v0.155.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.154.0...v0.155.0)

### Features

* **api:** api update ([#507](https://github.com/roarkhq/sdk-roark-analytics-node/issues/507)) ([e2c3d79](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e2c3d7951a77510df3a51dfc5e7499243b1328f3))

## 0.154.0 (2025-02-15)

Full Changelog: [v0.153.0...v0.154.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.153.0...v0.154.0)

### Features

* **api:** api update ([#504](https://github.com/roarkhq/sdk-roark-analytics-node/issues/504)) ([d9b3139](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d9b3139d8b1711e09f75b4c75017e04e9675b0ec))

## 0.153.0 (2025-02-15)

Full Changelog: [v0.152.0...v0.153.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.152.0...v0.153.0)

### Features

* **api:** api update ([#501](https://github.com/roarkhq/sdk-roark-analytics-node/issues/501)) ([e0ac181](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e0ac181b274e2e27181e91555f9d28d4e4eaed55))

## 0.152.0 (2025-02-15)

Full Changelog: [v0.151.0...v0.152.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.151.0...v0.152.0)

### Features

* **api:** api update ([#498](https://github.com/roarkhq/sdk-roark-analytics-node/issues/498)) ([6049e6d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6049e6ddb9c726ac5b44efa53f7ceb543bb6e138))

## 0.151.0 (2025-02-15)

Full Changelog: [v0.150.0...v0.151.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.150.0...v0.151.0)

### Features

* **api:** api update ([#495](https://github.com/roarkhq/sdk-roark-analytics-node/issues/495)) ([e0476da](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e0476daf00ee14be743b35ffb8c9c067526e16e8))

## 0.150.0 (2025-02-15)

Full Changelog: [v0.149.0...v0.150.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.149.0...v0.150.0)

### Features

* **api:** api update ([#492](https://github.com/roarkhq/sdk-roark-analytics-node/issues/492)) ([6eaa2aa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6eaa2aa024881b11e58bf2f2749b2d8c02360862))

## 0.149.0 (2025-02-15)

Full Changelog: [v0.148.0...v0.149.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.148.0...v0.149.0)

### Features

* **api:** api update ([#489](https://github.com/roarkhq/sdk-roark-analytics-node/issues/489)) ([6859bb2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6859bb239e0b42a97b78bf36b3cd3f49ee843642))

## 0.148.0 (2025-02-15)

Full Changelog: [v0.147.0...v0.148.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.147.0...v0.148.0)

### Features

* **api:** api update ([#486](https://github.com/roarkhq/sdk-roark-analytics-node/issues/486)) ([3a03711](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3a03711f1c168b01bbcdace65aac77d350325d45))

## 0.147.0 (2025-02-15)

Full Changelog: [v0.146.0...v0.147.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.146.0...v0.147.0)

### Features

* **api:** api update ([#483](https://github.com/roarkhq/sdk-roark-analytics-node/issues/483)) ([42a0a1d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/42a0a1d9e7718b5e39e5e3dadf1c1adc17b5896d))

## 0.146.0 (2025-02-15)

Full Changelog: [v0.145.0...v0.146.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.145.0...v0.146.0)

### Features

* **api:** api update ([#480](https://github.com/roarkhq/sdk-roark-analytics-node/issues/480)) ([d6ee00d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d6ee00d98e7b8bc999d9f42332159c95a66d319e))

## 0.145.0 (2025-02-15)

Full Changelog: [v0.144.0...v0.145.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.144.0...v0.145.0)

### Features

* **api:** api update ([#477](https://github.com/roarkhq/sdk-roark-analytics-node/issues/477)) ([cced567](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cced56700dfa2fa18add1666850c1ff13c054f3f))

## 0.144.0 (2025-02-15)

Full Changelog: [v0.143.0...v0.144.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.143.0...v0.144.0)

### Features

* **api:** api update ([#474](https://github.com/roarkhq/sdk-roark-analytics-node/issues/474)) ([a699c2f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a699c2ff130b77be38d8d3e973da7c5d2647deb2))

## 0.143.0 (2025-02-14)

Full Changelog: [v0.142.0...v0.143.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.142.0...v0.143.0)

### Features

* **api:** api update ([#471](https://github.com/roarkhq/sdk-roark-analytics-node/issues/471)) ([14bfe0a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/14bfe0a984de0257055e44b7cb7afc20ba6f209a))

## 0.142.0 (2025-02-14)

Full Changelog: [v0.141.1...v0.142.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.141.1...v0.142.0)

### Features

* **api:** api update ([#468](https://github.com/roarkhq/sdk-roark-analytics-node/issues/468)) ([4281bec](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4281becd7aeac3bbfddca5a888fbf5654eb91dfa))

## 0.141.1 (2025-02-14)

Full Changelog: [v0.141.0...v0.141.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.141.0...v0.141.1)

### Bug Fixes

* **client:** fix export map for index exports ([#465](https://github.com/roarkhq/sdk-roark-analytics-node/issues/465)) ([69126eb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/69126ebb3e1a768e4303c5b7dceacd02ac27ea2e))

## 0.141.0 (2025-02-14)

Full Changelog: [v0.140.0...v0.141.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.140.0...v0.141.0)

### Features

* **api:** api update ([#462](https://github.com/roarkhq/sdk-roark-analytics-node/issues/462)) ([80cad95](https://github.com/roarkhq/sdk-roark-analytics-node/commit/80cad95b48576133f20fe552b683ddc804e2cdc5))

## 0.140.0 (2025-02-14)

Full Changelog: [v0.139.0...v0.140.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.139.0...v0.140.0)

### Features

* **api:** api update ([#459](https://github.com/roarkhq/sdk-roark-analytics-node/issues/459)) ([cba7777](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cba777785a85faf86524bf9eaa8b37eac46e3438))

## 0.139.0 (2025-02-14)

Full Changelog: [v0.138.0...v0.139.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.138.0...v0.139.0)

### Features

* **api:** api update ([#456](https://github.com/roarkhq/sdk-roark-analytics-node/issues/456)) ([3518f04](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3518f04e2b894b1992b69f518519f6fca31de833))

## 0.138.0 (2025-02-13)

Full Changelog: [v0.137.0...v0.138.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.137.0...v0.138.0)

### Features

* **api:** api update ([#453](https://github.com/roarkhq/sdk-roark-analytics-node/issues/453)) ([cc35693](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cc356931134fab184948c21be1836916e1a5651f))

## 0.137.0 (2025-02-13)

Full Changelog: [v0.136.0...v0.137.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.136.0...v0.137.0)

### Features

* **api:** api update ([#450](https://github.com/roarkhq/sdk-roark-analytics-node/issues/450)) ([4eabb16](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4eabb16b040c370195c9b36ff555664273da88f2))

## 0.136.0 (2025-02-13)

Full Changelog: [v0.135.0...v0.136.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.135.0...v0.136.0)

### Features

* **api:** api update ([#447](https://github.com/roarkhq/sdk-roark-analytics-node/issues/447)) ([d008686](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d008686c4ca19f4fc9b93522f0c9f185c19fda02))

## 0.135.0 (2025-02-13)

Full Changelog: [v0.134.0...v0.135.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.134.0...v0.135.0)

### Features

* **api:** api update ([#444](https://github.com/roarkhq/sdk-roark-analytics-node/issues/444)) ([e11ffc8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e11ffc8161643b5e0ff5bb3a6962efe972c5cbf6))

## 0.134.0 (2025-02-13)

Full Changelog: [v0.133.0...v0.134.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.133.0...v0.134.0)

### Features

* **api:** api update ([#441](https://github.com/roarkhq/sdk-roark-analytics-node/issues/441)) ([2d4dd9e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2d4dd9eecaead695877dc2c2c737677751622c14))

## 0.133.0 (2025-02-13)

Full Changelog: [v0.132.0...v0.133.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.132.0...v0.133.0)

### Features

* **api:** api update ([#438](https://github.com/roarkhq/sdk-roark-analytics-node/issues/438)) ([0af0534](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0af05342a29ad0d8171389d63a9f7e7d5ab9b6ab))

## 0.132.0 (2025-02-13)

Full Changelog: [v0.131.0...v0.132.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.131.0...v0.132.0)

### Features

* **api:** api update ([#435](https://github.com/roarkhq/sdk-roark-analytics-node/issues/435)) ([c2cb5fb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c2cb5fbe7d3e0aaf31c01e3c69c5e38704b99b4a))

## 0.131.0 (2025-02-13)

Full Changelog: [v0.130.0...v0.131.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.130.0...v0.131.0)

### Features

* **api:** api update ([#428](https://github.com/roarkhq/sdk-roark-analytics-node/issues/428)) ([499f855](https://github.com/roarkhq/sdk-roark-analytics-node/commit/499f85553840eb47299d008a1ef2d8490da9b6a7))
* **api:** api update ([#430](https://github.com/roarkhq/sdk-roark-analytics-node/issues/430)) ([5a787dc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5a787dccf7e49b9d71b62f987e4dc6f7c6e94e23))
* **api:** api update ([#433](https://github.com/roarkhq/sdk-roark-analytics-node/issues/433)) ([08ab75a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/08ab75a2abc6ea44cf411a3d15f9068f6daa546f))

## 0.130.0 (2025-02-13)

Full Changelog: [v0.129.0...v0.130.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.129.0...v0.130.0)

### Features

* **api:** api update ([#426](https://github.com/roarkhq/sdk-roark-analytics-node/issues/426)) ([4bb3a7f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4bb3a7f7b45f384e3b4b8f3f38a98fc9209555a1))

## 0.129.0 (2025-02-13)

Full Changelog: [v0.128.0...v0.129.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.128.0...v0.129.0)

### Features

* **api:** api update ([#423](https://github.com/roarkhq/sdk-roark-analytics-node/issues/423)) ([d5eb1e7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d5eb1e750419cc2335b9eab1f7f352b696e1ed54))

## 0.128.0 (2025-02-13)

Full Changelog: [v0.127.0...v0.128.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.127.0...v0.128.0)

### Features

* **api:** api update ([#420](https://github.com/roarkhq/sdk-roark-analytics-node/issues/420)) ([cc7ca09](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cc7ca09496c7eb021df1839d1d3462266583e4ae))

## 0.127.0 (2025-02-13)

Full Changelog: [v0.126.0...v0.127.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.126.0...v0.127.0)

### Features

* **api:** api update ([#417](https://github.com/roarkhq/sdk-roark-analytics-node/issues/417)) ([637d9ef](https://github.com/roarkhq/sdk-roark-analytics-node/commit/637d9efac099d9bae51b4a200574f87f6a60c6f3))

## 0.126.0 (2025-02-13)

Full Changelog: [v0.125.0...v0.126.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.125.0...v0.126.0)

### Features

* **api:** api update ([#414](https://github.com/roarkhq/sdk-roark-analytics-node/issues/414)) ([3dd2e1d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3dd2e1d36bf8fa5d574e2c816b2d827e42428879))

## 0.125.0 (2025-02-13)

Full Changelog: [v0.124.0...v0.125.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.124.0...v0.125.0)

### Features

* **api:** api update ([#411](https://github.com/roarkhq/sdk-roark-analytics-node/issues/411)) ([0eba111](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0eba1112f38366a7422d17cf059c9f8b2add6438))

## 0.124.0 (2025-02-13)

Full Changelog: [v0.123.0...v0.124.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.123.0...v0.124.0)

### Features

* **api:** api update ([#408](https://github.com/roarkhq/sdk-roark-analytics-node/issues/408)) ([2559f79](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2559f7951fac62e49cf39af21b7ef78ae73b15eb))

## 0.123.0 (2025-02-13)

Full Changelog: [v0.122.0...v0.123.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.122.0...v0.123.0)

### Features

* **api:** api update ([#405](https://github.com/roarkhq/sdk-roark-analytics-node/issues/405)) ([d8bcdba](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d8bcdba2a7f89fdf62847246928400ee27c4277c))

## 0.122.0 (2025-02-13)

Full Changelog: [v0.121.0...v0.122.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.121.0...v0.122.0)

### Features

* **api:** api update ([#402](https://github.com/roarkhq/sdk-roark-analytics-node/issues/402)) ([45125b4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/45125b498f54c15e530b3c8904c09c53b7b82c39))

## 0.121.0 (2025-02-13)

Full Changelog: [v0.120.0...v0.121.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.120.0...v0.121.0)

### Features

* **api:** api update ([#399](https://github.com/roarkhq/sdk-roark-analytics-node/issues/399)) ([a7ff71c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a7ff71cfd248992198c71856bbf2f19293cdaa8b))

## 0.120.0 (2025-02-13)

Full Changelog: [v0.119.0...v0.120.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.119.0...v0.120.0)

### Features

* **api:** api update ([#396](https://github.com/roarkhq/sdk-roark-analytics-node/issues/396)) ([8b1c909](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8b1c9094c4074e5cfb4353f3fe0a384826971071))

## 0.119.0 (2025-02-12)

Full Changelog: [v0.118.0...v0.119.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.118.0...v0.119.0)

### Features

* **api:** api update ([#393](https://github.com/roarkhq/sdk-roark-analytics-node/issues/393)) ([1661ff4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1661ff49a214a16819c30fc096d728dcc9e15c39))

## 0.118.0 (2025-02-12)

Full Changelog: [v0.117.0...v0.118.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.117.0...v0.118.0)

### Features

* **api:** api update ([#390](https://github.com/roarkhq/sdk-roark-analytics-node/issues/390)) ([5e0699f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5e0699ff152de0b535224f1716df850eade5ffd0))

## 0.117.0 (2025-02-12)

Full Changelog: [v0.116.0...v0.117.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.116.0...v0.117.0)

### Features

* **api:** api update ([#387](https://github.com/roarkhq/sdk-roark-analytics-node/issues/387)) ([4e479d7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4e479d773f9d12a9b9fabc7d6cc056cc8406a539))

## 0.116.0 (2025-02-12)

Full Changelog: [v0.115.0...v0.116.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.115.0...v0.116.0)

### Features

* **api:** api update ([#384](https://github.com/roarkhq/sdk-roark-analytics-node/issues/384)) ([f5a7c7a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f5a7c7a150a0400f8eb22b299ee197d4781f0a43))

## 0.115.0 (2025-02-12)

Full Changelog: [v0.114.0...v0.115.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.114.0...v0.115.0)

### Features

* **api:** api update ([#381](https://github.com/roarkhq/sdk-roark-analytics-node/issues/381)) ([a1218f6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a1218f6b4c27708cc2b87e3626fa6766189cb766))

## 0.114.0 (2025-02-12)

Full Changelog: [v0.113.0...v0.114.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.113.0...v0.114.0)

### Features

* **api:** api update ([#378](https://github.com/roarkhq/sdk-roark-analytics-node/issues/378)) ([226fda5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/226fda5984f90c99de41034a34997541748d9f77))

## 0.113.0 (2025-02-12)

Full Changelog: [v0.112.0...v0.113.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.112.0...v0.113.0)

### Features

* **api:** api update ([#375](https://github.com/roarkhq/sdk-roark-analytics-node/issues/375)) ([6ed2af2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6ed2af2aa56696407130468dcc4e55bce7dc7fd5))

## 0.112.0 (2025-02-12)

Full Changelog: [v0.111.0...v0.112.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.111.0...v0.112.0)

### Features

* **api:** api update ([#372](https://github.com/roarkhq/sdk-roark-analytics-node/issues/372)) ([672690c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/672690c94a60b38fcdca4e6276a269e84a2bc181))

## 0.111.0 (2025-02-12)

Full Changelog: [v0.110.0...v0.111.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.110.0...v0.111.0)

### Features

* **api:** api update ([#369](https://github.com/roarkhq/sdk-roark-analytics-node/issues/369)) ([1e95a9e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1e95a9e2cb46a7b0fddaeea0926bc52de7f8575d))

## 0.110.0 (2025-02-12)

Full Changelog: [v0.109.0...v0.110.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.109.0...v0.110.0)

### Features

* **api:** api update ([#366](https://github.com/roarkhq/sdk-roark-analytics-node/issues/366)) ([e892dd0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e892dd0e85579985a3247815b28a5818cf2a78de))

## 0.109.0 (2025-02-12)

Full Changelog: [v0.108.0...v0.109.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.108.0...v0.109.0)

### Features

* **api:** api update ([#363](https://github.com/roarkhq/sdk-roark-analytics-node/issues/363)) ([68e5045](https://github.com/roarkhq/sdk-roark-analytics-node/commit/68e5045b1373ca56a0928f4b559fff10170b4aa6))

## 0.108.0 (2025-02-12)

Full Changelog: [v0.107.0...v0.108.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.107.0...v0.108.0)

### Features

* **api:** api update ([#360](https://github.com/roarkhq/sdk-roark-analytics-node/issues/360)) ([cad719d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cad719d65e0560df432731cbc57e238d3be46e80))

## 0.107.0 (2025-02-11)

Full Changelog: [v0.106.0...v0.107.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.106.0...v0.107.0)

### Features

* **api:** api update ([#357](https://github.com/roarkhq/sdk-roark-analytics-node/issues/357)) ([62a56ac](https://github.com/roarkhq/sdk-roark-analytics-node/commit/62a56ace0461c775e7ac8a7c63d8786e5725d80e))

## 0.106.0 (2025-02-11)

Full Changelog: [v0.105.0...v0.106.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.105.0...v0.106.0)

### Features

* **api:** api update ([#354](https://github.com/roarkhq/sdk-roark-analytics-node/issues/354)) ([c45f876](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c45f876fc79a849fc171af0b099e25c1b67e022f))

## 0.105.0 (2025-02-11)

Full Changelog: [v0.104.0...v0.105.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.104.0...v0.105.0)

### Features

* **api:** api update ([#351](https://github.com/roarkhq/sdk-roark-analytics-node/issues/351)) ([8cbe793](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8cbe793dc9a26b389a867c5f66a1ea473817ceb9))

## 0.104.0 (2025-02-11)

Full Changelog: [v0.103.0...v0.104.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.103.0...v0.104.0)

### Features

* **api:** api update ([#348](https://github.com/roarkhq/sdk-roark-analytics-node/issues/348)) ([8543f61](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8543f6118f25e59b52e0db17810a9724dd32eb40))

## 0.103.0 (2025-02-11)

Full Changelog: [v0.102.0...v0.103.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.102.0...v0.103.0)

### Features

* **api:** api update ([#345](https://github.com/roarkhq/sdk-roark-analytics-node/issues/345)) ([9d3e62a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9d3e62a78053e729f83565e42449f794ddd87f44))

## 0.102.0 (2025-02-11)

Full Changelog: [v0.101.0...v0.102.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.101.0...v0.102.0)

### Features

* **api:** api update ([#342](https://github.com/roarkhq/sdk-roark-analytics-node/issues/342)) ([1511094](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1511094ed3cedb05d8df210c2137bd1bfe183a96))

## 0.101.0 (2025-02-11)

Full Changelog: [v0.100.0...v0.101.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.100.0...v0.101.0)

### Features

* **api:** api update ([#339](https://github.com/roarkhq/sdk-roark-analytics-node/issues/339)) ([8df05b9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8df05b9dcdee7d647b38510688f9d4f3ebb5111e))

## 0.100.0 (2025-02-11)

Full Changelog: [v0.99.0...v0.100.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.99.0...v0.100.0)

### Features

* **api:** api update ([#336](https://github.com/roarkhq/sdk-roark-analytics-node/issues/336)) ([6a4c13a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6a4c13ae240b8b00011a819cdda718d108756ec5))

## 0.99.0 (2025-02-11)

Full Changelog: [v0.98.0...v0.99.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.98.0...v0.99.0)

### Features

* **api:** api update ([#333](https://github.com/roarkhq/sdk-roark-analytics-node/issues/333)) ([fa95cdb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fa95cdb5f6bad1280f6fa4f3d2339ba14a12561f))

## 0.98.0 (2025-02-11)

Full Changelog: [v0.97.0...v0.98.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.97.0...v0.98.0)

### Features

* **api:** api update ([#330](https://github.com/roarkhq/sdk-roark-analytics-node/issues/330)) ([e8104bf](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e8104bf4877d78c4d12f4a5268a7b7e4be12ba62))

## 0.97.0 (2025-02-11)

Full Changelog: [v0.96.0...v0.97.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.96.0...v0.97.0)

### Features

* **api:** api update ([#327](https://github.com/roarkhq/sdk-roark-analytics-node/issues/327)) ([9bd0c25](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9bd0c25a975ecc88979266647ff3dc01090d9b05))

## 0.96.0 (2025-02-11)

Full Changelog: [v0.95.0...v0.96.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.95.0...v0.96.0)

### Features

* **api:** api update ([#324](https://github.com/roarkhq/sdk-roark-analytics-node/issues/324)) ([7c12bcc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7c12bcc31089fa917baad0183d3c7fc79f4ff90d))

## 0.95.0 (2025-02-11)

Full Changelog: [v0.94.0...v0.95.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.94.0...v0.95.0)

### Features

* **api:** api update ([#321](https://github.com/roarkhq/sdk-roark-analytics-node/issues/321)) ([ef66a33](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ef66a333883c2ec80d55b96cf4e7807926bb33fd))

## 0.94.0 (2025-02-11)

Full Changelog: [v0.93.0...v0.94.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.93.0...v0.94.0)

### Features

* **api:** api update ([#318](https://github.com/roarkhq/sdk-roark-analytics-node/issues/318)) ([6577f48](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6577f48bb49e6f4fe2dcd8937d780682894f9a08))

## 0.93.0 (2025-02-11)

Full Changelog: [v0.92.0...v0.93.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.92.0...v0.93.0)

### Features

* **api:** api update ([#315](https://github.com/roarkhq/sdk-roark-analytics-node/issues/315)) ([1ac541a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/1ac541a05cc1f85f3265ddf91b3e588e42b7781f))

## 0.92.0 (2025-02-11)

Full Changelog: [v0.91.0...v0.92.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.91.0...v0.92.0)

### Features

* **api:** api update ([#312](https://github.com/roarkhq/sdk-roark-analytics-node/issues/312)) ([715c54f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/715c54f93115930533f9a4e5ed77fbca8ba98bb6))

## 0.91.0 (2025-02-11)

Full Changelog: [v0.90.0...v0.91.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.90.0...v0.91.0)

### Features

* **api:** api update ([#309](https://github.com/roarkhq/sdk-roark-analytics-node/issues/309)) ([6e23b2b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6e23b2b4bc4f23dce7186671adc74b7429c62e81))

## 0.90.0 (2025-02-11)

Full Changelog: [v0.89.0...v0.90.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.89.0...v0.90.0)

### Features

* **api:** api update ([#306](https://github.com/roarkhq/sdk-roark-analytics-node/issues/306)) ([9dafee6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9dafee62066feb2eb02129d9374bede89d3b05c5))

## 0.89.0 (2025-02-11)

Full Changelog: [v0.88.0...v0.89.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.88.0...v0.89.0)

### Features

* **api:** api update ([#303](https://github.com/roarkhq/sdk-roark-analytics-node/issues/303)) ([56c92cb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/56c92cb51dc83543727623512a26d6dc0d1a308f))

## 0.88.0 (2025-02-11)

Full Changelog: [v0.87.0...v0.88.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.87.0...v0.88.0)

### Features

* **api:** api update ([#300](https://github.com/roarkhq/sdk-roark-analytics-node/issues/300)) ([39f3100](https://github.com/roarkhq/sdk-roark-analytics-node/commit/39f3100e9bfdd4456a9b25176d53c03179bc8afe))

## 0.87.0 (2025-02-11)

Full Changelog: [v0.86.0...v0.87.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.86.0...v0.87.0)

### Features

* **api:** api update ([#297](https://github.com/roarkhq/sdk-roark-analytics-node/issues/297)) ([ede4877](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ede4877cc1a68b758691545952399f789af2528e))

## 0.86.0 (2025-02-11)

Full Changelog: [v0.85.0...v0.86.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.85.0...v0.86.0)

### Features

* **api:** api update ([#294](https://github.com/roarkhq/sdk-roark-analytics-node/issues/294)) ([de8e210](https://github.com/roarkhq/sdk-roark-analytics-node/commit/de8e210b26d2c75b7a809b691bce10d791838d63))

## 0.85.0 (2025-02-11)

Full Changelog: [v0.84.0...v0.85.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.84.0...v0.85.0)

### Features

* **api:** api update ([#291](https://github.com/roarkhq/sdk-roark-analytics-node/issues/291)) ([6832e6b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6832e6b3911f6ab7923afe44c216ff49ec74b7c7))

## 0.84.0 (2025-02-11)

Full Changelog: [v0.83.0...v0.84.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.83.0...v0.84.0)

### Features

* **api:** api update ([#288](https://github.com/roarkhq/sdk-roark-analytics-node/issues/288)) ([a6e9705](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a6e9705192fa053b7754b986beb397b761f40300))

## 0.83.0 (2025-02-11)

Full Changelog: [v0.82.0...v0.83.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.82.0...v0.83.0)

### Features

* **api:** api update ([#282](https://github.com/roarkhq/sdk-roark-analytics-node/issues/282)) ([dcf30a4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dcf30a41eb6d35463f8183d12af2bf0dc52b33c6))
* **api:** api update ([#283](https://github.com/roarkhq/sdk-roark-analytics-node/issues/283)) ([0c29d7d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0c29d7d28949404304891a08a3607c64cc18126e))
* **api:** api update ([#286](https://github.com/roarkhq/sdk-roark-analytics-node/issues/286)) ([abbcc86](https://github.com/roarkhq/sdk-roark-analytics-node/commit/abbcc86c2a11251ececbf52960b13eaa1b40375c))

## 0.82.0 (2025-02-11)

Full Changelog: [v0.81.0...v0.82.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.81.0...v0.82.0)

### Features

* **api:** api update ([#280](https://github.com/roarkhq/sdk-roark-analytics-node/issues/280)) ([cfa3e39](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cfa3e392bc5e518af36984ede147c14d752b52a5))

## 0.81.0 (2025-02-11)

Full Changelog: [v0.80.0...v0.81.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.80.0...v0.81.0)

### Features

* **api:** api update ([#277](https://github.com/roarkhq/sdk-roark-analytics-node/issues/277)) ([d9408a1](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d9408a117cdf892ae8b2ecb8403a80aa68dab8bb))

## 0.80.0 (2025-02-11)

Full Changelog: [v0.79.0...v0.80.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.79.0...v0.80.0)

### Features

* **api:** api update ([#274](https://github.com/roarkhq/sdk-roark-analytics-node/issues/274)) ([dd3dd2e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dd3dd2e9ad0a378c73398189a6120e5b63c29c4f))

## 0.79.0 (2025-02-11)

Full Changelog: [v0.78.0...v0.79.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.78.0...v0.79.0)

### Features

* **api:** api update ([#271](https://github.com/roarkhq/sdk-roark-analytics-node/issues/271)) ([fa85f6e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fa85f6eb0db13674b93e64cb3dc9b8f8fd3b00f3))

## 0.78.0 (2025-02-11)

Full Changelog: [v0.77.0...v0.78.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.77.0...v0.78.0)

### Features

* **api:** api update ([#268](https://github.com/roarkhq/sdk-roark-analytics-node/issues/268)) ([11db931](https://github.com/roarkhq/sdk-roark-analytics-node/commit/11db9313318b1c485f665d9f8a0fb6537e48f331))

## 0.77.0 (2025-02-11)

Full Changelog: [v0.76.0...v0.77.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.76.0...v0.77.0)

### Features

* **api:** api update ([#265](https://github.com/roarkhq/sdk-roark-analytics-node/issues/265)) ([27dfe97](https://github.com/roarkhq/sdk-roark-analytics-node/commit/27dfe97e54dc2fcbd5891a369c400dec585798ce))

## 0.76.0 (2025-02-11)

Full Changelog: [v0.75.0...v0.76.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.75.0...v0.76.0)

### Features

* **api:** api update ([#262](https://github.com/roarkhq/sdk-roark-analytics-node/issues/262)) ([61a7afd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/61a7afd28c838a3fe5c5fbd214d9db1d2281f847))

## 0.75.0 (2025-02-11)

Full Changelog: [v0.74.0...v0.75.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.74.0...v0.75.0)

### Features

* **api:** api update ([#259](https://github.com/roarkhq/sdk-roark-analytics-node/issues/259)) ([afd3842](https://github.com/roarkhq/sdk-roark-analytics-node/commit/afd38424613f73a3f5ceec796b4e0e4e3a034766))

## 0.74.0 (2025-02-11)

Full Changelog: [v0.73.0...v0.74.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.73.0...v0.74.0)

### Features

* **api:** api update ([#256](https://github.com/roarkhq/sdk-roark-analytics-node/issues/256)) ([865e4a5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/865e4a5e53c5d3fe77f9ba8e3c139d720e67343d))

## 0.73.0 (2025-02-11)

Full Changelog: [v0.72.0...v0.73.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.72.0...v0.73.0)

### Features

* **api:** api update ([#253](https://github.com/roarkhq/sdk-roark-analytics-node/issues/253)) ([98022ea](https://github.com/roarkhq/sdk-roark-analytics-node/commit/98022eab8a966f256399f2516804a3fd602050b2))

## 0.72.0 (2025-02-10)

Full Changelog: [v0.71.0...v0.72.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.71.0...v0.72.0)

### Features

* **api:** api update ([#250](https://github.com/roarkhq/sdk-roark-analytics-node/issues/250)) ([180105a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/180105a569083ec7937dfce1f5d5e65914ee0dd8))

## 0.71.0 (2025-02-10)

Full Changelog: [v0.70.0...v0.71.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.70.0...v0.71.0)

### Features

* **api:** api update ([#247](https://github.com/roarkhq/sdk-roark-analytics-node/issues/247)) ([4a0f87b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4a0f87b5b053b082bf81231087975ec4facc8bba))

## 0.70.0 (2025-02-10)

Full Changelog: [v0.69.0...v0.70.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.69.0...v0.70.0)

### Features

* **api:** api update ([#244](https://github.com/roarkhq/sdk-roark-analytics-node/issues/244)) ([f654263](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f654263af5f14d4743b09b18eb576a3772fc1bf5))

## 0.69.0 (2025-02-10)

Full Changelog: [v0.68.0...v0.69.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.68.0...v0.69.0)

### Features

* **api:** api update ([#241](https://github.com/roarkhq/sdk-roark-analytics-node/issues/241)) ([c19c82d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/c19c82de4ead48255cf73df70b6ab02eaba2aab1))

## 0.68.0 (2025-02-10)

Full Changelog: [v0.67.0...v0.68.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.67.0...v0.68.0)

### Features

* **api:** api update ([#238](https://github.com/roarkhq/sdk-roark-analytics-node/issues/238)) ([a32faf6](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a32faf6efcaca06901c7258a60ac7f5ebfb8f976))

## 0.67.0 (2025-02-10)

Full Changelog: [v0.66.0...v0.67.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.66.0...v0.67.0)

### Features

* **api:** api update ([#235](https://github.com/roarkhq/sdk-roark-analytics-node/issues/235)) ([f739abb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f739abb9ace1e0edf41ea309b7b8d59c3e1c4080))

## 0.66.0 (2025-02-10)

Full Changelog: [v0.65.0...v0.66.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.65.0...v0.66.0)

### Features

* **api:** api update ([#232](https://github.com/roarkhq/sdk-roark-analytics-node/issues/232)) ([d41f141](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d41f141e3bf3ed4a3522a22f9a8bb35b844cc0a7))

## 0.65.0 (2025-02-10)

Full Changelog: [v0.64.0...v0.65.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.64.0...v0.65.0)

### Features

* **api:** api update ([#229](https://github.com/roarkhq/sdk-roark-analytics-node/issues/229)) ([ff9360c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ff9360c0adafcb0e47db7af9eed3592dacb3aa88))

## 0.64.0 (2025-02-10)

Full Changelog: [v0.63.0...v0.64.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.63.0...v0.64.0)

### Features

* **api:** api update ([#226](https://github.com/roarkhq/sdk-roark-analytics-node/issues/226)) ([fa046b3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fa046b34c0ae5ff3e76b5234190cb4c573e9fc1d))

## 0.63.0 (2025-02-10)

Full Changelog: [v0.62.0...v0.63.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.62.0...v0.63.0)

### Features

* **api:** api update ([#223](https://github.com/roarkhq/sdk-roark-analytics-node/issues/223)) ([7bb3735](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7bb373500a90e96064aea92290159de6d362ea2b))

## 0.62.0 (2025-02-10)

Full Changelog: [v0.61.0...v0.62.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.61.0...v0.62.0)

### Features

* **api:** api update ([#220](https://github.com/roarkhq/sdk-roark-analytics-node/issues/220)) ([0e56bf2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0e56bf221b290bdbd769a10e265986f1c1958eab))

## 0.61.0 (2025-02-10)

Full Changelog: [v0.60.0...v0.61.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.60.0...v0.61.0)

### Features

* **api:** api update ([#217](https://github.com/roarkhq/sdk-roark-analytics-node/issues/217)) ([87652aa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/87652aa60674a8cc3b1cca1f0ab095bc71d60b80))

## 0.60.0 (2025-02-10)

Full Changelog: [v0.59.0...v0.60.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.59.0...v0.60.0)

### Features

* **api:** api update ([#214](https://github.com/roarkhq/sdk-roark-analytics-node/issues/214)) ([17f328c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/17f328c536d614dabeb53ab8e4a23d46f91a8596))

## 0.59.0 (2025-02-10)

Full Changelog: [v0.58.0...v0.59.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.58.0...v0.59.0)

### Features

* **api:** api update ([#211](https://github.com/roarkhq/sdk-roark-analytics-node/issues/211)) ([713a1d3](https://github.com/roarkhq/sdk-roark-analytics-node/commit/713a1d38fb4166fa9df89f0b1e648d54b66fc4c2))

## 0.58.0 (2025-02-10)

Full Changelog: [v0.57.0...v0.58.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.57.0...v0.58.0)

### Features

* **api:** api update ([#208](https://github.com/roarkhq/sdk-roark-analytics-node/issues/208)) ([0ec51f7](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0ec51f726b209b90cc64869e35dd321fd504078e))

## 0.57.0 (2025-02-10)

Full Changelog: [v0.56.0...v0.57.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.56.0...v0.57.0)

### Features

* **api:** api update ([#205](https://github.com/roarkhq/sdk-roark-analytics-node/issues/205)) ([467476a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/467476a19c37c31a80b043b635f375d1948a3e7b))

## 0.56.0 (2025-02-09)

Full Changelog: [v0.55.0...v0.56.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.55.0...v0.56.0)

### Features

* **api:** api update ([#202](https://github.com/roarkhq/sdk-roark-analytics-node/issues/202)) ([a4aa5c0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a4aa5c0b3e645111639cc4a5a0e6bad11f629fb2))

## 0.55.0 (2025-02-09)

Full Changelog: [v0.54.0...v0.55.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.54.0...v0.55.0)

### Features

* **api:** api update ([#199](https://github.com/roarkhq/sdk-roark-analytics-node/issues/199)) ([daad80b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/daad80b288f25223d82f3e72c7686beb9b610b73))

## 0.54.0 (2025-02-09)

Full Changelog: [v0.53.0...v0.54.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.53.0...v0.54.0)

### Features

* **api:** api update ([#196](https://github.com/roarkhq/sdk-roark-analytics-node/issues/196)) ([bb3fc24](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bb3fc24fadc69601b2666f70d521eabb79212ab5))

## 0.53.0 (2025-02-09)

Full Changelog: [v0.52.0...v0.53.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.52.0...v0.53.0)

### Features

* **api:** api update ([#193](https://github.com/roarkhq/sdk-roark-analytics-node/issues/193)) ([435442e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/435442ecfdab60e8cc2b67a10a419474372e0ef4))

## 0.52.0 (2025-02-09)

Full Changelog: [v0.51.0...v0.52.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.51.0...v0.52.0)

### Features

* **api:** api update ([#190](https://github.com/roarkhq/sdk-roark-analytics-node/issues/190)) ([02b5881](https://github.com/roarkhq/sdk-roark-analytics-node/commit/02b588182d1ca320e8f316ddbb014e39e6754269))

## 0.51.0 (2025-02-09)

Full Changelog: [v0.50.0...v0.51.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.50.0...v0.51.0)

### Features

* **api:** api update ([#187](https://github.com/roarkhq/sdk-roark-analytics-node/issues/187)) ([3e1debb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3e1debbea457bfac8ab2d2e1b2765cb3dfa5f914))

## 0.50.0 (2025-02-09)

Full Changelog: [v0.49.0...v0.50.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.49.0...v0.50.0)

### Features

* **api:** api update ([#184](https://github.com/roarkhq/sdk-roark-analytics-node/issues/184)) ([8891c4d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8891c4d854e23c6f103a30f3365da37ccd603ab0))

## 0.49.0 (2025-02-09)

Full Changelog: [v0.48.0...v0.49.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.48.0...v0.49.0)

### Features

* **api:** api update ([#181](https://github.com/roarkhq/sdk-roark-analytics-node/issues/181)) ([109a6dd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/109a6dd1e024caebdaca0bfbb9bef382e030f9c4))

## 0.48.0 (2025-02-09)

Full Changelog: [v0.47.0...v0.48.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.47.0...v0.48.0)

### Features

* **api:** api update ([#178](https://github.com/roarkhq/sdk-roark-analytics-node/issues/178)) ([a02efc5](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a02efc58de7a7dd2135b7c89869da0c225bf155e))

## 0.47.0 (2025-02-09)

Full Changelog: [v0.46.0...v0.47.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.46.0...v0.47.0)

### Features

* **api:** api update ([#175](https://github.com/roarkhq/sdk-roark-analytics-node/issues/175)) ([32c691a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/32c691a66c591e34e814d1f62e97b1a9c1af83b9))

## 0.46.0 (2025-02-09)

Full Changelog: [v0.45.0...v0.46.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.45.0...v0.46.0)

### Features

* **api:** api update ([#172](https://github.com/roarkhq/sdk-roark-analytics-node/issues/172)) ([419fd39](https://github.com/roarkhq/sdk-roark-analytics-node/commit/419fd399b3ae80f6ebad59cf171e032087f42f95))

## 0.45.0 (2025-02-09)

Full Changelog: [v0.44.0...v0.45.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.44.0...v0.45.0)

### Features

* **api:** api update ([#169](https://github.com/roarkhq/sdk-roark-analytics-node/issues/169)) ([8e4d148](https://github.com/roarkhq/sdk-roark-analytics-node/commit/8e4d1484bc8c2e5bb19613bc44c80329bdad231a))

## 0.44.0 (2025-02-09)

Full Changelog: [v0.43.0...v0.44.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.43.0...v0.44.0)

### Features

* **api:** api update ([#166](https://github.com/roarkhq/sdk-roark-analytics-node/issues/166)) ([0ad6a92](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0ad6a924f837f9e63de41da788c9ef4036e77c95))

## 0.43.0 (2025-02-08)

Full Changelog: [v0.42.0...v0.43.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.42.0...v0.43.0)

### Features

* **api:** api update ([#163](https://github.com/roarkhq/sdk-roark-analytics-node/issues/163)) ([363127f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/363127fe6bd2d6d746f1e5d792706759b87c4771))

## 0.42.0 (2025-02-08)

Full Changelog: [v0.41.0...v0.42.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.41.0...v0.42.0)

### Features

* **api:** api update ([#160](https://github.com/roarkhq/sdk-roark-analytics-node/issues/160)) ([801234f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/801234fee9761f3382220e786c16cad8ed398da7))

## 0.41.0 (2025-02-08)

Full Changelog: [v0.40.0...v0.41.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.40.0...v0.41.0)

### Features

* **api:** api update ([#157](https://github.com/roarkhq/sdk-roark-analytics-node/issues/157)) ([4e41f60](https://github.com/roarkhq/sdk-roark-analytics-node/commit/4e41f60478cfefd08711ecba68b663c2d659e5b1))

## 0.40.0 (2025-02-08)

Full Changelog: [v0.39.0...v0.40.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.39.0...v0.40.0)

### Features

* **api:** api update ([#154](https://github.com/roarkhq/sdk-roark-analytics-node/issues/154)) ([f66a055](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f66a0552044fd55c03ec52af99e156b2238911db))

## 0.39.0 (2025-02-08)

Full Changelog: [v0.38.0...v0.39.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.38.0...v0.39.0)

### Features

* **api:** api update ([#151](https://github.com/roarkhq/sdk-roark-analytics-node/issues/151)) ([f15df87](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f15df87d5501812b1e101765001eb445bf24afa5))

## 0.38.0 (2025-02-08)

Full Changelog: [v0.37.0...v0.38.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.37.0...v0.38.0)

### Features

* **api:** api update ([#148](https://github.com/roarkhq/sdk-roark-analytics-node/issues/148)) ([5d7c17c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5d7c17c2dde33960a646c0ffbf178709ae8b5039))

## 0.37.0 (2025-02-08)

Full Changelog: [v0.36.0...v0.37.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.36.0...v0.37.0)

### Features

* **api:** api update ([#145](https://github.com/roarkhq/sdk-roark-analytics-node/issues/145)) ([7fc7da9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/7fc7da92bb06af1e77d9dc16081ccdc37a7c02ed))

## 0.36.0 (2025-02-08)

Full Changelog: [v0.35.0...v0.36.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.35.0...v0.36.0)

### Features

* **api:** api update ([#142](https://github.com/roarkhq/sdk-roark-analytics-node/issues/142)) ([ce35f20](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ce35f2032b7746349c215c6a0debffa664b75c37))

## 0.35.0 (2025-02-07)

Full Changelog: [v0.34.0...v0.35.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.34.0...v0.35.0)

### Features

* **api:** api update ([#139](https://github.com/roarkhq/sdk-roark-analytics-node/issues/139)) ([02d63aa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/02d63aaf05b508621c22fceb5438f5d5b822127f))

## 0.34.0 (2025-02-07)

Full Changelog: [v0.33.0...v0.34.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.33.0...v0.34.0)

### Features

* **api:** api update ([#136](https://github.com/roarkhq/sdk-roark-analytics-node/issues/136)) ([1458701](https://github.com/roarkhq/sdk-roark-analytics-node/commit/14587013b63b96922384f788a187646f2cae2aa5))

## 0.33.0 (2025-02-07)

Full Changelog: [v0.32.0...v0.33.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.32.0...v0.33.0)

### Features

* **api:** api update ([#133](https://github.com/roarkhq/sdk-roark-analytics-node/issues/133)) ([ba1102a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/ba1102a65b56588d8bc918fee71004036921b197))

## 0.32.0 (2025-02-07)

Full Changelog: [v0.31.0...v0.32.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.31.0...v0.32.0)

### Features

* **api:** api update ([#130](https://github.com/roarkhq/sdk-roark-analytics-node/issues/130)) ([dd8f9a0](https://github.com/roarkhq/sdk-roark-analytics-node/commit/dd8f9a05bc3bf460798c8ddca22e9a7d070815b7))

## 0.31.0 (2025-02-07)

Full Changelog: [v0.30.0...v0.31.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.30.0...v0.31.0)

### Features

* **api:** api update ([#127](https://github.com/roarkhq/sdk-roark-analytics-node/issues/127)) ([effcd2f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/effcd2fdde81a7d850e75a3ace3f3abef85ae077))

## 0.30.0 (2025-02-07)

Full Changelog: [v0.29.0...v0.30.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.29.0...v0.30.0)

### Features

* **api:** api update ([#124](https://github.com/roarkhq/sdk-roark-analytics-node/issues/124)) ([591e6c2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/591e6c2d06147373bce14bc3cdf539f36bba2ea1))

## 0.29.0 (2025-02-07)

Full Changelog: [v0.28.0...v0.29.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.28.0...v0.29.0)

### Features

* **api:** api update ([#121](https://github.com/roarkhq/sdk-roark-analytics-node/issues/121)) ([f51de5f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f51de5fbf1d0790bdae168e83e99c2992ce685ff))

## 0.28.0 (2025-02-07)

Full Changelog: [v0.27.0...v0.28.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.27.0...v0.28.0)

### Features

* **api:** api update ([#118](https://github.com/roarkhq/sdk-roark-analytics-node/issues/118)) ([fb0d4bb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fb0d4bbca7b12b075b53031128eacdcfd2aae179))

## 0.27.0 (2025-02-07)

Full Changelog: [v0.26.0...v0.27.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.26.0...v0.27.0)

### Features

* **api:** api update ([#115](https://github.com/roarkhq/sdk-roark-analytics-node/issues/115)) ([6b5ee48](https://github.com/roarkhq/sdk-roark-analytics-node/commit/6b5ee4825e1cdf148b400d9e1d948125f46a5c14))

## 0.26.0 (2025-02-07)

Full Changelog: [v0.25.0...v0.26.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.25.0...v0.26.0)

### Features

* **api:** api update ([#112](https://github.com/roarkhq/sdk-roark-analytics-node/issues/112)) ([29be60b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/29be60ba50953fd4dbf348a6cf03e0904d2cf367))

## 0.25.0 (2025-02-06)

Full Changelog: [v0.24.0...v0.25.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.24.0...v0.25.0)

### Features

* **api:** api update ([#109](https://github.com/roarkhq/sdk-roark-analytics-node/issues/109)) ([d31abcc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d31abcc243ff6800abe04fe0afab1cb82afcacf2))

## 0.24.0 (2025-02-06)

Full Changelog: [v0.23.0...v0.24.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.23.0...v0.24.0)

### Features

* **api:** api update ([#106](https://github.com/roarkhq/sdk-roark-analytics-node/issues/106)) ([cc94633](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cc946338c308235c2acc7e7529660f654d11ed7e))

## 0.23.0 (2025-02-06)

Full Changelog: [v0.22.0...v0.23.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.22.0...v0.23.0)

### Features

* **api:** api update ([#103](https://github.com/roarkhq/sdk-roark-analytics-node/issues/103)) ([d9868e2](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d9868e2b47906db290c6300f8cff5e7106aa0323))

## 0.22.0 (2025-02-06)

Full Changelog: [v0.21.0...v0.22.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.21.0...v0.22.0)

### Features

* **api:** api update ([#100](https://github.com/roarkhq/sdk-roark-analytics-node/issues/100)) ([f7c8749](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f7c874918dcff20f2b774e3dae4fb302a48a3965))

## 0.21.0 (2025-02-06)

Full Changelog: [v0.20.0...v0.21.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.20.0...v0.21.0)

### Features

* **api:** api update ([#97](https://github.com/roarkhq/sdk-roark-analytics-node/issues/97)) ([43fd924](https://github.com/roarkhq/sdk-roark-analytics-node/commit/43fd924eb1d686aaecfc11623b28d521550ede05))

## 0.20.0 (2025-02-06)

Full Changelog: [v0.19.0...v0.20.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.19.0...v0.20.0)

### Features

* **api:** api update ([#94](https://github.com/roarkhq/sdk-roark-analytics-node/issues/94)) ([65f11ec](https://github.com/roarkhq/sdk-roark-analytics-node/commit/65f11ec5bebabb673cc339e637accaaa7d53334a))

## 0.19.0 (2025-02-06)

Full Changelog: [v0.18.0...v0.19.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.18.0...v0.19.0)

### Features

* **api:** api update ([#91](https://github.com/roarkhq/sdk-roark-analytics-node/issues/91)) ([614cf9c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/614cf9c848b6b570298e550a935c1fcdb2c1587a))

## 0.18.0 (2025-02-06)

Full Changelog: [v0.17.0...v0.18.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.17.0...v0.18.0)

### Features

* **api:** api update ([#88](https://github.com/roarkhq/sdk-roark-analytics-node/issues/88)) ([46f96b4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/46f96b4eff54d87909be9af138d13b8a81c8f6da))

## 0.17.0 (2025-02-06)

Full Changelog: [v0.16.0...v0.17.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.16.0...v0.17.0)

### Features

* **api:** api update ([#85](https://github.com/roarkhq/sdk-roark-analytics-node/issues/85)) ([931dc25](https://github.com/roarkhq/sdk-roark-analytics-node/commit/931dc257052e80fc20d8c1e895cf011ec23c39ba))

## 0.16.0 (2025-02-05)

Full Changelog: [v0.15.0...v0.16.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.15.0...v0.16.0)

### Features

* **api:** api update ([#82](https://github.com/roarkhq/sdk-roark-analytics-node/issues/82)) ([081292b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/081292b894c9a3e36c5d7f8c01645c5143aee5ba))

## 0.15.0 (2025-02-05)

Full Changelog: [v0.14.0...v0.15.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.14.0...v0.15.0)

### Features

* **api:** api update ([#79](https://github.com/roarkhq/sdk-roark-analytics-node/issues/79)) ([380c91b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/380c91bcb7ab950bdc61c22a07eadd53f0f07af7))

## 0.14.0 (2025-02-05)

Full Changelog: [v0.13.0...v0.14.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.13.0...v0.14.0)

### Features

* **api:** api update ([#76](https://github.com/roarkhq/sdk-roark-analytics-node/issues/76)) ([3cb7cfc](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3cb7cfcf29f2e21319cbb66f064e2072a67830a7))

## 0.13.0 (2025-02-05)

Full Changelog: [v0.12.0...v0.13.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.12.0...v0.13.0)

### Features

* **api:** api update ([#73](https://github.com/roarkhq/sdk-roark-analytics-node/issues/73)) ([871d2cd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/871d2cdf66df68f2aeb07dfe63cdbc4fb92db44e))

## 0.12.0 (2025-02-05)

Full Changelog: [v0.11.0...v0.12.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.11.0...v0.12.0)

### Features

* **api:** api update ([#70](https://github.com/roarkhq/sdk-roark-analytics-node/issues/70)) ([a98a2b9](https://github.com/roarkhq/sdk-roark-analytics-node/commit/a98a2b9fdd6951694631f382ff78f326d10732dd))

## 0.11.0 (2025-02-05)

Full Changelog: [v0.10.0...v0.11.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.10.0...v0.11.0)

### Features

* **api:** api update ([#67](https://github.com/roarkhq/sdk-roark-analytics-node/issues/67)) ([eb9344b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/eb9344b7d4de3a26025d2654d6320e2cf96485e6))

## 0.10.0 (2025-02-05)

Full Changelog: [v0.9.0...v0.10.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.9.0...v0.10.0)

### Features

* **api:** api update ([#64](https://github.com/roarkhq/sdk-roark-analytics-node/issues/64)) ([73e46ea](https://github.com/roarkhq/sdk-roark-analytics-node/commit/73e46eab880508c29a24d7e28ebf2fb2df02e21c))

## 0.9.0 (2025-02-05)

Full Changelog: [v0.8.0...v0.9.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.8.0...v0.9.0)

### Features

* **api:** api update ([#61](https://github.com/roarkhq/sdk-roark-analytics-node/issues/61)) ([e7d4a0a](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e7d4a0a30c96757fa357610906c66f56b18114c4))

## 0.8.0 (2025-02-05)

Full Changelog: [v0.7.0...v0.8.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.7.0...v0.8.0)

### Features

* **api:** api update ([#58](https://github.com/roarkhq/sdk-roark-analytics-node/issues/58)) ([93de85f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/93de85f33a46a6d1f93e52e8689aa3a2438a4b8a))

## 0.7.0 (2025-02-05)

Full Changelog: [v0.6.0...v0.7.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.6.0...v0.7.0)

### Features

* **api:** api update ([#55](https://github.com/roarkhq/sdk-roark-analytics-node/issues/55)) ([e8baa22](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e8baa22ed4416437ca96e9481c2598c1300eea79))

## 0.6.0 (2025-02-05)

Full Changelog: [v0.5.0...v0.6.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.5.0...v0.6.0)

### Features

* **api:** api update ([#52](https://github.com/roarkhq/sdk-roark-analytics-node/issues/52)) ([b23f201](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b23f2015558036443e61f2b8fe8a397155b08ace))

## 0.5.0 (2025-02-05)

Full Changelog: [v0.4.0...v0.5.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.4.0...v0.5.0)

### Features

* **api:** api update ([#49](https://github.com/roarkhq/sdk-roark-analytics-node/issues/49)) ([b1b5824](https://github.com/roarkhq/sdk-roark-analytics-node/commit/b1b58243bde0bcd138ba890fdeb4d0475ab3d1b7))

## 0.4.0 (2025-02-05)

Full Changelog: [v0.3.0...v0.4.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.3.0...v0.4.0)

### Features

* **api:** api update ([#46](https://github.com/roarkhq/sdk-roark-analytics-node/issues/46)) ([58262fa](https://github.com/roarkhq/sdk-roark-analytics-node/commit/58262fa82167ae63b73369ef515f9391a0befece))

## 0.3.0 (2025-02-05)

Full Changelog: [v0.2.0...v0.3.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.2.0...v0.3.0)

### Features

* **api:** api update ([#43](https://github.com/roarkhq/sdk-roark-analytics-node/issues/43)) ([015f704](https://github.com/roarkhq/sdk-roark-analytics-node/commit/015f7048571723ef0f28c2db4b814991afe5495b))

## 0.2.0 (2025-02-05)

Full Changelog: [v0.1.1...v0.2.0](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.1.1...v0.2.0)

### Features

* **api:** api update ([#41](https://github.com/roarkhq/sdk-roark-analytics-node/issues/41)) ([9ff9308](https://github.com/roarkhq/sdk-roark-analytics-node/commit/9ff9308a7c0648d35e949975511f3c1d4e75facd))
* **client:** send `X-Stainless-Timeout` header ([#39](https://github.com/roarkhq/sdk-roark-analytics-node/issues/39)) ([72037fe](https://github.com/roarkhq/sdk-roark-analytics-node/commit/72037fed5cf82f475606b645378f8a501a8a3177))

## 0.1.1 (2025-02-05)

Full Changelog: [v0.1.0-alpha.7...v0.1.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.1.0-alpha.7...v0.1.1)

### Features

* **api:** api update ([#12](https://github.com/roarkhq/sdk-roark-analytics-node/issues/12)) ([0958bbb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0958bbbfe2cfe1697083c5d1e6cb68cda9da6628))
* **api:** api update ([#15](https://github.com/roarkhq/sdk-roark-analytics-node/issues/15)) ([5775c93](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5775c93bc4629407ae6c05f60875d17ba7c2c83c))
* **api:** api update ([#18](https://github.com/roarkhq/sdk-roark-analytics-node/issues/18)) ([3be0935](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3be0935eb1e2027a8fc4481c52f2c8aaa3ab4273))
* **api:** api update ([#20](https://github.com/roarkhq/sdk-roark-analytics-node/issues/20)) ([20fdd38](https://github.com/roarkhq/sdk-roark-analytics-node/commit/20fdd3899ed77f9f3ce9c2e4841207dcaf2aefa0))
* **api:** api update ([#21](https://github.com/roarkhq/sdk-roark-analytics-node/issues/21)) ([283646f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/283646f7f9ddc09d707460c3936b176c07aa34e6))
* **api:** api update ([#22](https://github.com/roarkhq/sdk-roark-analytics-node/issues/22)) ([2cf4c74](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2cf4c74d4ab7866f430b8381ee0f77733d1907ad))
* **api:** api update ([#23](https://github.com/roarkhq/sdk-roark-analytics-node/issues/23)) ([5bd6848](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5bd684842db3bab62f281563e2c3db78f47afb4b))
* **api:** api update ([#24](https://github.com/roarkhq/sdk-roark-analytics-node/issues/24)) ([4100067](https://github.com/roarkhq/sdk-roark-analytics-node/commit/41000673c5f1d89be3652142b6d79f010a6e3853))
* **api:** api update ([#25](https://github.com/roarkhq/sdk-roark-analytics-node/issues/25)) ([fa0eb0d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fa0eb0d086c500af26e0dbaf5603075d597d1ba0))
* **api:** api update ([#26](https://github.com/roarkhq/sdk-roark-analytics-node/issues/26)) ([2c07c42](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2c07c422c401ba6e9a96b6b722e9a5286cf14cd4))
* **api:** api update ([#27](https://github.com/roarkhq/sdk-roark-analytics-node/issues/27)) ([28a178c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/28a178c2662092f7520533e6c31556c17e2f7999))
* **api:** api update ([#28](https://github.com/roarkhq/sdk-roark-analytics-node/issues/28)) ([820a23d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/820a23d4df952317fef686c3292e28dc364f4863))
* **api:** api update ([#29](https://github.com/roarkhq/sdk-roark-analytics-node/issues/29)) ([e99289d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e99289dedf559145dd7a5ace558921b8b47e8127))
* **api:** api update ([#30](https://github.com/roarkhq/sdk-roark-analytics-node/issues/30)) ([727a6e4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/727a6e480bc0e376b09b011fd9f4b7c8f4d14ed6))
* **api:** api update ([#31](https://github.com/roarkhq/sdk-roark-analytics-node/issues/31)) ([463408f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/463408f52fd013ab77e92de18f648182b4221078))
* **api:** api update ([#34](https://github.com/roarkhq/sdk-roark-analytics-node/issues/34)) ([97e5e5c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/97e5e5c2a8b0abce6271ee09f3a2369fd53d8caa))
* **api:** api update ([#37](https://github.com/roarkhq/sdk-roark-analytics-node/issues/37)) ([23835ac](https://github.com/roarkhq/sdk-roark-analytics-node/commit/23835ac4dce6edf98ecc301afab9af68004d9292))
* **api:** api update ([#9](https://github.com/roarkhq/sdk-roark-analytics-node/issues/9)) ([f1a6417](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f1a6417e601ecaa226ee6dd5fc798f650873de37))
* **api:** manual updates ([#6](https://github.com/roarkhq/sdk-roark-analytics-node/issues/6)) ([d0eb21e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d0eb21e5116a9ce99f7198ac430eec2ed68cf0ed))
* infra ([623be67](https://github.com/roarkhq/sdk-roark-analytics-node/commit/623be67bbf59dd58637f91e22695a1dd2d2ff573))
* update ([29aa2fd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/29aa2fd9082574b81b3d13d95aa73220640f289c))
* update naming ([47805d8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/47805d8e6d415a0ba893e1d1c1721a5353534e42))


### Chores

* go live ([#1](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1)) ([cf06981](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cf0698104a1500407147f051274319c0a86acb81))
* sync repo ([99b8ded](https://github.com/roarkhq/sdk-roark-analytics-node/commit/99b8ded280ad59dfc07d78970ea2afc7bd5c9a2a))
* update SDK settings ([#3](https://github.com/roarkhq/sdk-roark-analytics-node/issues/3)) ([69914ad](https://github.com/roarkhq/sdk-roark-analytics-node/commit/69914ad5f9e08dfbd858302dae447817f3422923))


### Documentation

* overhaul ([71eff8f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/71eff8f544a2d9ab1ce0fa290e95b66b7a63a16c))
* update readme ([de6f98b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/de6f98b7fca5ecf5ae161145103d36ba67c91d4b))
* use listen instead of live ([bb3e881](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bb3e8814c9cc76f7f63c8c47ad38f91e01ba2201))

## 0.1.0-alpha.7 (2025-02-05)

Full Changelog: [v0.1.0-alpha.6...v0.1.0-alpha.7](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.1.0-alpha.6...v0.1.0-alpha.7)

### Features

* **api:** api update ([#12](https://github.com/roarkhq/sdk-roark-analytics-node/issues/12)) ([0958bbb](https://github.com/roarkhq/sdk-roark-analytics-node/commit/0958bbbfe2cfe1697083c5d1e6cb68cda9da6628))
* **api:** api update ([#15](https://github.com/roarkhq/sdk-roark-analytics-node/issues/15)) ([5775c93](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5775c93bc4629407ae6c05f60875d17ba7c2c83c))
* **api:** api update ([#18](https://github.com/roarkhq/sdk-roark-analytics-node/issues/18)) ([3be0935](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3be0935eb1e2027a8fc4481c52f2c8aaa3ab4273))
* **api:** api update ([#20](https://github.com/roarkhq/sdk-roark-analytics-node/issues/20)) ([20fdd38](https://github.com/roarkhq/sdk-roark-analytics-node/commit/20fdd3899ed77f9f3ce9c2e4841207dcaf2aefa0))
* **api:** api update ([#21](https://github.com/roarkhq/sdk-roark-analytics-node/issues/21)) ([283646f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/283646f7f9ddc09d707460c3936b176c07aa34e6))
* **api:** api update ([#22](https://github.com/roarkhq/sdk-roark-analytics-node/issues/22)) ([2cf4c74](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2cf4c74d4ab7866f430b8381ee0f77733d1907ad))
* **api:** api update ([#23](https://github.com/roarkhq/sdk-roark-analytics-node/issues/23)) ([5bd6848](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5bd684842db3bab62f281563e2c3db78f47afb4b))
* **api:** api update ([#24](https://github.com/roarkhq/sdk-roark-analytics-node/issues/24)) ([4100067](https://github.com/roarkhq/sdk-roark-analytics-node/commit/41000673c5f1d89be3652142b6d79f010a6e3853))
* **api:** api update ([#25](https://github.com/roarkhq/sdk-roark-analytics-node/issues/25)) ([fa0eb0d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fa0eb0d086c500af26e0dbaf5603075d597d1ba0))
* **api:** api update ([#26](https://github.com/roarkhq/sdk-roark-analytics-node/issues/26)) ([2c07c42](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2c07c422c401ba6e9a96b6b722e9a5286cf14cd4))
* **api:** api update ([#27](https://github.com/roarkhq/sdk-roark-analytics-node/issues/27)) ([28a178c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/28a178c2662092f7520533e6c31556c17e2f7999))
* **api:** api update ([#28](https://github.com/roarkhq/sdk-roark-analytics-node/issues/28)) ([820a23d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/820a23d4df952317fef686c3292e28dc364f4863))
* **api:** api update ([#29](https://github.com/roarkhq/sdk-roark-analytics-node/issues/29)) ([e99289d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e99289dedf559145dd7a5ace558921b8b47e8127))
* **api:** api update ([#30](https://github.com/roarkhq/sdk-roark-analytics-node/issues/30)) ([727a6e4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/727a6e480bc0e376b09b011fd9f4b7c8f4d14ed6))
* **api:** api update ([#31](https://github.com/roarkhq/sdk-roark-analytics-node/issues/31)) ([463408f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/463408f52fd013ab77e92de18f648182b4221078))
* **api:** api update ([#34](https://github.com/roarkhq/sdk-roark-analytics-node/issues/34)) ([97e5e5c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/97e5e5c2a8b0abce6271ee09f3a2369fd53d8caa))
* **api:** api update ([#9](https://github.com/roarkhq/sdk-roark-analytics-node/issues/9)) ([f1a6417](https://github.com/roarkhq/sdk-roark-analytics-node/commit/f1a6417e601ecaa226ee6dd5fc798f650873de37))
* **api:** manual updates ([#6](https://github.com/roarkhq/sdk-roark-analytics-node/issues/6)) ([d0eb21e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d0eb21e5116a9ce99f7198ac430eec2ed68cf0ed))
* infra ([623be67](https://github.com/roarkhq/sdk-roark-analytics-node/commit/623be67bbf59dd58637f91e22695a1dd2d2ff573))
* update ([29aa2fd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/29aa2fd9082574b81b3d13d95aa73220640f289c))
* update naming ([47805d8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/47805d8e6d415a0ba893e1d1c1721a5353534e42))


### Chores

* go live ([#1](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1)) ([cf06981](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cf0698104a1500407147f051274319c0a86acb81))
* sync repo ([99b8ded](https://github.com/roarkhq/sdk-roark-analytics-node/commit/99b8ded280ad59dfc07d78970ea2afc7bd5c9a2a))
* update SDK settings ([#3](https://github.com/roarkhq/sdk-roark-analytics-node/issues/3)) ([69914ad](https://github.com/roarkhq/sdk-roark-analytics-node/commit/69914ad5f9e08dfbd858302dae447817f3422923))


### Documentation

* overhaul ([71eff8f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/71eff8f544a2d9ab1ce0fa290e95b66b7a63a16c))
* update readme ([de6f98b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/de6f98b7fca5ecf5ae161145103d36ba67c91d4b))
* use listen instead of live ([bb3e881](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bb3e8814c9cc76f7f63c8c47ad38f91e01ba2201))

## 0.1.0-alpha.6 (2025-02-05)

Full Changelog: [v0.1.0-alpha.5...v0.1.0-alpha.6](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.1.0-alpha.5...v0.1.0-alpha.6)

### Features

* **api:** api update ([#18](https://github.com/roarkhq/sdk-roark-analytics-node/issues/18)) ([3be0935](https://github.com/roarkhq/sdk-roark-analytics-node/commit/3be0935eb1e2027a8fc4481c52f2c8aaa3ab4273))
* **api:** api update ([#20](https://github.com/roarkhq/sdk-roark-analytics-node/issues/20)) ([20fdd38](https://github.com/roarkhq/sdk-roark-analytics-node/commit/20fdd3899ed77f9f3ce9c2e4841207dcaf2aefa0))
* **api:** api update ([#21](https://github.com/roarkhq/sdk-roark-analytics-node/issues/21)) ([283646f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/283646f7f9ddc09d707460c3936b176c07aa34e6))
* **api:** api update ([#22](https://github.com/roarkhq/sdk-roark-analytics-node/issues/22)) ([2cf4c74](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2cf4c74d4ab7866f430b8381ee0f77733d1907ad))
* **api:** api update ([#23](https://github.com/roarkhq/sdk-roark-analytics-node/issues/23)) ([5bd6848](https://github.com/roarkhq/sdk-roark-analytics-node/commit/5bd684842db3bab62f281563e2c3db78f47afb4b))
* **api:** api update ([#24](https://github.com/roarkhq/sdk-roark-analytics-node/issues/24)) ([4100067](https://github.com/roarkhq/sdk-roark-analytics-node/commit/41000673c5f1d89be3652142b6d79f010a6e3853))
* **api:** api update ([#25](https://github.com/roarkhq/sdk-roark-analytics-node/issues/25)) ([fa0eb0d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/fa0eb0d086c500af26e0dbaf5603075d597d1ba0))
* **api:** api update ([#26](https://github.com/roarkhq/sdk-roark-analytics-node/issues/26)) ([2c07c42](https://github.com/roarkhq/sdk-roark-analytics-node/commit/2c07c422c401ba6e9a96b6b722e9a5286cf14cd4))
* **api:** api update ([#27](https://github.com/roarkhq/sdk-roark-analytics-node/issues/27)) ([28a178c](https://github.com/roarkhq/sdk-roark-analytics-node/commit/28a178c2662092f7520533e6c31556c17e2f7999))
* **api:** api update ([#28](https://github.com/roarkhq/sdk-roark-analytics-node/issues/28)) ([820a23d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/820a23d4df952317fef686c3292e28dc364f4863))
* **api:** api update ([#29](https://github.com/roarkhq/sdk-roark-analytics-node/issues/29)) ([e99289d](https://github.com/roarkhq/sdk-roark-analytics-node/commit/e99289dedf559145dd7a5ace558921b8b47e8127))
* **api:** api update ([#30](https://github.com/roarkhq/sdk-roark-analytics-node/issues/30)) ([727a6e4](https://github.com/roarkhq/sdk-roark-analytics-node/commit/727a6e480bc0e376b09b011fd9f4b7c8f4d14ed6))
* **api:** api update ([#31](https://github.com/roarkhq/sdk-roark-analytics-node/issues/31)) ([463408f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/463408f52fd013ab77e92de18f648182b4221078))

## 0.1.0-alpha.5 (2025-02-04)

Full Changelog: [v0.1.0-alpha.4...v0.1.0-alpha.5](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.1.0-alpha.4...v0.1.0-alpha.5)

### Features

* **api:** api update ([#15](https://github.com/roarkhq/sdk-roark-analytics-node/issues/15)) ([d638e9e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d638e9e55f3ad430f0e3d41130fc7b5e1cda1a35))

## 0.1.0-alpha.4 (2025-02-04)

Full Changelog: [v0.1.0-alpha.3...v0.1.0-alpha.4](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.1.0-alpha.3...v0.1.0-alpha.4)

### Features

* **api:** api update ([#12](https://github.com/roarkhq/sdk-roark-analytics-node/issues/12)) ([631d097](https://github.com/roarkhq/sdk-roark-analytics-node/commit/631d097b94d49dc0dbc61f4800aa09a706d26af2))

## 0.1.0-alpha.3 (2025-02-04)

Full Changelog: [v0.1.0-alpha.2...v0.1.0-alpha.3](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.1.0-alpha.2...v0.1.0-alpha.3)

### Features

* **api:** api update ([#9](https://github.com/roarkhq/sdk-roark-analytics-node/issues/9)) ([08f5d88](https://github.com/roarkhq/sdk-roark-analytics-node/commit/08f5d88652501d6c534f0a4d57c26a5ee6052b75))

## 0.1.0-alpha.2 (2025-02-04)

Full Changelog: [v0.1.0-alpha.1...v0.1.0-alpha.2](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.1.0-alpha.1...v0.1.0-alpha.2)

### Features

* **api:** manual updates ([#6](https://github.com/roarkhq/sdk-roark-analytics-node/issues/6)) ([d0eb21e](https://github.com/roarkhq/sdk-roark-analytics-node/commit/d0eb21e5116a9ce99f7198ac430eec2ed68cf0ed))

## 0.1.0-alpha.1 (2025-02-04)

Full Changelog: [v0.0.1-alpha.0...v0.1.0-alpha.1](https://github.com/roarkhq/sdk-roark-analytics-node/compare/v0.0.1-alpha.0...v0.1.0-alpha.1)

### Features

* infra ([623be67](https://github.com/roarkhq/sdk-roark-analytics-node/commit/623be67bbf59dd58637f91e22695a1dd2d2ff573))
* update ([29aa2fd](https://github.com/roarkhq/sdk-roark-analytics-node/commit/29aa2fd9082574b81b3d13d95aa73220640f289c))
* update naming ([47805d8](https://github.com/roarkhq/sdk-roark-analytics-node/commit/47805d8e6d415a0ba893e1d1c1721a5353534e42))


### Chores

* go live ([#1](https://github.com/roarkhq/sdk-roark-analytics-node/issues/1)) ([cf06981](https://github.com/roarkhq/sdk-roark-analytics-node/commit/cf0698104a1500407147f051274319c0a86acb81))
* sync repo ([99b8ded](https://github.com/roarkhq/sdk-roark-analytics-node/commit/99b8ded280ad59dfc07d78970ea2afc7bd5c9a2a))
* update SDK settings ([#3](https://github.com/roarkhq/sdk-roark-analytics-node/issues/3)) ([69914ad](https://github.com/roarkhq/sdk-roark-analytics-node/commit/69914ad5f9e08dfbd858302dae447817f3422923))


### Documentation

* overhaul ([71eff8f](https://github.com/roarkhq/sdk-roark-analytics-node/commit/71eff8f544a2d9ab1ce0fa290e95b66b7a63a16c))
* update readme ([de6f98b](https://github.com/roarkhq/sdk-roark-analytics-node/commit/de6f98b7fca5ecf5ae161145103d36ba67c91d4b))
* use listen instead of live ([bb3e881](https://github.com/roarkhq/sdk-roark-analytics-node/commit/bb3e8814c9cc76f7f63c8c47ad38f91e01ba2201))

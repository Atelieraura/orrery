import { PromptModule as P } from '../core/PromptModule'

export const modules: P[] = [
  new P('royal-kingdom', 'Royal Kingdom', ['Level Variants', 'Low Match', 'Loss Aversion', 'Payer Segments', 'Price Ladder', 'Rewarded Ads'],
`Algorithms: Twin Level Table, Low Match spawner, streak Loss Aversion screen, payer/non-payer LTV segmentation, escalating continue offers.
Model: L = {base, assist}; moves M_assist = round(0.67 * M_base).
LowMatch(p): with probability p, sample a tile from T \\ Matches(board). p in [0, 0.5].
Tune with Monte Carlo (n >= 10000 per level) until win rate w is within target +/- 0.03.
Continue: one published price per pack, constant across users and retries. List boosters at stake truthfully.`),
  new P('tiktok', 'TikTok', ['Ranking', 'Skip Prediction', 'Context Signals', 'Prefetch', 'On-device AI'],
`Algorithms: server Recommend Scores, on-device context classifiers, Skip Prediction refetch, session-start prediction.
Score(u,v) = w1*(1-P_skip) + w2*P_finish + w3*P_like + w4*P_comment + w5*P_follow.
Context c = (motion, battery, charging, brightness, mute), opt-in only, processed locally.
If P(skip rest of queue) > tau, fetch a fresh diverse batch (MMR, lambda = 0.7).
Offer a break reminder when idle and lying down signals suggest sleep.`),
  new P('candy-crush', 'Candy Crush', ['DDA', 'Pass Proximity', 'Target Curve', 'Smart Rewards', 'ML Offers'],
`Algorithms: Pass Proximity (as heard in source), per-move target lookup table, two-way Dynamic Difficulty Adjustment (help and "harder" branches).
prox(t) = P(win | state_t), estimated by rollouts. target(level,t) comes from a precomputed table.
e = prox(t) - target. If e < -d raise helpful spawn weight; if e > d lower it. Clamp changes per move.
Final move: bounded bonus drop (max 56 pieces).
Rewards scale with need: reward = clamp(k*(1-prox)). Offers may vary in content, never in unit price.`),
  new P('subway-surfers', 'Subway Surfers', ['Rules Engine', 'Remote Config', 'A/B Testing', 'Economy', 'Ad Logging'],
`Algorithms: JSON Rules Engine over a player profile, server Remote Config, concurrent A/B variants, per-impression revenue logging.
Rule = {when: predicate(profile), then: patch(config), priority, ttl}. Resolve by priority, deterministically.
Patchable: speed cap, power-up spawn, ad cadence, shop layout.
Variant = hash(userId, experimentId) mod N. Analyze with sequential testing and retention guardrail metrics.
Validate every JSON file against a schema; keep a safe offline default.`),
  new P('block-blast', 'Block Blast', ['XGBoost', 'Boost Then Kill', 'Death Algorithm', 'Ad Value', 'Revive'],
`Observed tactics: local XGBoost ad-value model, "Boost Then Kill", "High Value Ad Harvest", "Death Algorithm" (forced unwinnable turn), score inflation on revive.
Fair rebuild: difficulty driven by skill only, never ad value.
Piece sampler: softmax(beta * fit(piece, board)), beta adapts to recent session length.
Invariant: at least one legal placement is offered whenever the board allows it (solver check).
Revive is optional and clearly labelled. Scores are never altered.`),
  new P('tinder', 'Tinder', ['Embeddings', 'Attention Time', 'RSR Ratio', 'Photo Picker', 'Upsell'],
`Algorithms: taste embedding, dwell-time signal, RSR (right-swipes received / impressions), on-device Photo Selector, "high RSR upsell".
taste(u) = normalize(sum w_i * emb(photo_i)), w_i = log(1 + dwell_i) over liked photos.
match(u,v) = cos(taste(u), emb(v)). Smooth RSR with a Beta(a,b) prior: (likes+a)/(views+a+b).
Photo Picker: local, consented, returns top 27 by sharpness, lighting, face visibility and user preference.
Never infer or score skin tone, age, weight, body exposure or explicitness. Add exposure fairness for new profiles.`),
  new P('instagram', 'Instagram', ['Affinity Score', 'Notifications', 'Ad Load', 'Local AI', 'Friends First'],
`Algorithms: per-follow affinity coefficient, next-message and notification-click prediction, User Dollar Value, ad substitution for friends.
affinity(u,v) = sum k_i * x_i * exp(-age_i / half_life). Delete it on unfollow or block.
rank = affinity^a * relevance^b. Friends share of feed >= user-chosen floor.
Ad load is fixed and independent of who the user is viewing or tapped. Never read private messages.`),
  new P('clash-royale', 'Clash Royale', ['Matchmaking', 'Bots', 'K-Factor', 'Churn Guard', 'Card Balance'],
`Algorithms: replay-trained bots (imitation learning), losing-streak rescue, upgrade-linked bot rate, "K-Factor Gated" trophy gain.
Elo: E = 1 / (1 + 10^((Rb-Ra)/400)); R' = R + K*(S - E). Same K rule for both players.
Bots are visibly labelled, offered after L straight losses, and never affect ranked rating.
Balance cards from human-only matches with Wilson confidence intervals.`),
  new P('matchington-mansion', 'Matchington Mansion', ['Spend Tiers', 'Near Miss', 'Pacing', 'Win Streaks', 'DDA'],
`Algorithms: 56-day spend window into 8 tiers, "Progress Rate" pacing, "Adjust Move" near-miss offset (3 free, 5 payer), "Must Lose" mode, bot events.
Fair rebuild: pacing p(t) = goals_done/goals_total tracks curve p*(t) = (t/M)^g.
Assist when p(t) < p*(t) - d. Never withhold pieces to force a loss, never key difficulty or price on spend.
Show events with bots as bot events.`),
  new P('monopoly-go', 'Monopoly GO', ['RTP', 'Onboarding Script', 'Drop Odds', 'Events', 'Bots'],
`Algorithms: slot-style RTP tiers (free draw 8% low, 26% high), scripted first 80 rolls, "Kill Switch Threshold" on album completion, CheckAndPrepareBotAccounts, timed bot raids.
RTP = sum P_i * V_i / cost. Publish the odds table and keep it fixed during a session.
Collection: add pity so item is guaranteed by draw N; expected draws follow the coupon collector sum n * sum(1/i).
Tutorial may be scripted if labelled. No kill switch. No real-money chance mechanics for minors.`),
  new P('black-friday', 'Black Friday Deals', ['Price History', 'Fake Discounts', 'Timers', 'Stock Claims', 'Deal Finder'],
`Tactics detected: anchor inflation before a sale, self-resetting countdowns, false "selling fast" labels, unlinked sale collections.
Build a shopper-side deal checker using public product feeds, within site terms and rate limits.
ref = median price over previous 90 days. true_discount = (ref - price) / ref.
Flag Inflated if max price in last 14 days > 1.15 * ref. Flag Fake Timer if a deadline renews.
Compare any stock claim with published availability. Show evidence beside each verdict.`),
]

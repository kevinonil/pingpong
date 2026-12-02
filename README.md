# Neural Pong — Reinforcement Learning Lab

A dependency-free browser Pong environment with a tabular Q-learning agent on the left and a predictive computer opponent on the right. It uses HTML5 Canvas and vanilla JavaScript; no build step, API key, or package installation is required.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Press **Start training**. For local static hosting, run `python -m http.server 8000` and open `http://localhost:8000`.

## Deploy with GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, select `main` (or the feature branch after merging) and `/(root)`, then save.

## Learning implementation

- **Algorithm:** online tabular Q-learning with epsilon-greedy exploration and terminal-aware TD updates: Q(s,a) ← Q(s,a) + α[r + γ max Q(s',a') − Q(s,a)].
- **State:** discretized ball horizontal/vertical position, predicted interception region, vertical velocity, paddle position, and direction of travel.
- **Actions:** move up, hold, or move down.
- **Rewards:** +10 for returning the ball, +50 for scoring, −50 for conceding a point, a small time cost, and bounded potential-based shaping when movement reduces interception error.
- **Episodes:** each training episode is a simulated match to five points. Episodes are simulated in batches independently of the rendered preview, so training can run faster than real time.
- **Opponent:** predicts reflected ball trajectories, with adjustable movement response and targeting error.
- **Evaluation:** Watch AI renders the current greedy policy without changing Q-values. Play against AI lets the user control the right paddle by touch/mouse or arrow keys.
- **Persistence:** Save model stores the Q-table, exploration state, counters, and recent chart history in browser localStorage. Load model restores them in that browser profile.

## Dashboard

Start, Pause, Resume, Watch AI, Play against AI, Reset stats, Reset AI model, Save model, and Load model controls are provided. Training speed controls the requested simulation throughput (the browser's CPU and frame budget can limit achieved episodes/s). The opponent difficulty slider affects the predictive opponent. Charts and telemetry are based on completed simulated training episodes, not fabricated UI values.

## Notes

A fresh model starts with an empty Q-table and epsilon = 1.0. Reward feedback changes Q-values through the TD update; this is genuine reinforcement learning rather than a scripted left-side policy. Training outcomes depend on the discretization, opponent settings, browser performance, and training duration. Beating the expert is not guaranteed at a fixed episode count. Training statistics are separate from the Watch AI evaluation match.

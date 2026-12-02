# Neural Pong — Reinforcement Learning Lab

A browser-based 2D Pong environment with a tabular Q-learning agent on the left and a predictive computer opponent on the right. The project is dependency-free: HTML5 Canvas and vanilla JavaScript.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Press **Start training**. No server, package installation, API key, or build step is required.

For local static hosting, you can also run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then save.
4. Wait for the Pages deployment to finish. The site will be published at the repository's GitHub Pages address.

## How learning works

- **Environment:** each training episode simulates a complete match to five points. Training runs headlessly in batches; Watch AI renders the current greedy policy.
- **Agent:** tabular Q-learning with an epsilon-greedy action policy. The discretized state includes ball height, predicted interception region, vertical ball velocity, paddle position, and ball direction. Actions move the paddle up, hold it, or move it down.
- **Update:** Q(s,a) ← Q(s,a) + α[r + γ max Q(s',a') − Q(s,a)]. Terminal transitions do not bootstrap.
- **Rewards:** +10 for a successful return, +50 for scoring a point, −50 for conceding a point, and a small per-step cost to encourage efficient play.
- **Opponent:** tracks the ball's reflected trajectory and moves toward the predicted intercept, with adjustable reaction accuracy and movement speed.
- **Persistence:** Save model stores the Q-table and training counters in browser localStorage. Load model restores them in the same browser profile.

## Dashboard controls

- **Start / Pause / Resume:** control accelerated batch training.
- **Watch AI:** pause training and render the current greedy policy in the game view.
- **Reset stats:** clear counters and charts while retaining the learned Q-table.
- **Reset model:** erase the Q-table and reset training counters.
- **Save / Load model:** persist and restore the model in browser storage.
- **Training speed:** changes the batch size used for accelerated training.
- **Opponent difficulty:** adjusts the expert opponent's movement speed and targeting error.

## Notes

This is a genuine online Q-learning implementation, not a scripted left-side policy. A fresh model begins with an empty Q-table and explores actions. Learning quality depends on training time, reward design, state discretization, and opponent difficulty; beating the expert is not guaranteed after a fixed episode count. Training statistics are generated from simulated matches. The rendered Watch AI match is a visualization/evaluation mode and does not itself update the Q-table.

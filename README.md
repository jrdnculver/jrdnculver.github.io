# Coded Distortion

Static GitHub Pages site. No build step or external dependencies.

## Local development
Run `python -m http.server 8000` from the repository root and open http://localhost:8000. Jeopardy requires HTTP to fetch its data.

## Deployment
Copy the contents of this repository to the GitHub Pages publishing branch. The original CNAME and application URLs are preserved.

## Structure
- `css/site.css`: shared responsive theme
- `programs/WeightLossAlgoritmWeb`: calorie planner, projection and CSV export
- `programs/JeopardyScript`: trivia game and precomputed batches of complete first-round boards
- `programs/JeopardyScript/data/data.json`: original archive, retained unchanged

Calorie projections use Mifflin–St Jeor and a simplified energy deficit model, not medical advice. Jeopardy supports the first round, as in the original playable board. Archive clues are displayed as plain text.

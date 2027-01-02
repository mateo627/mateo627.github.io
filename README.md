# Mateo Cafferata Pardina

[Personal website](https://mateocaff.com/) covering my engineering experience, independent AI verification work, and 32 public open-source projects.

## Highlights

- [Recursive self-improvement (RSI) evals](https://mateocaff.com/#rsi) lets you compare EI3’s self-review with answering once or reviewing blind. Switch the baseline to count corrections and losses. The [research note](https://github.com/mateo627/ai-research-pretraining-datasets/blob/main/docs/ei3/RSI.md) also covers recursive examples and scoring-rule selection.

- [Would you switch for 19 more correct answers?](./notes/ei3.html) lets you compare six changes to a frozen model across 54 tracks. Choose a split and track, then select **Link to this view** to share it. The [paired counts](https://github.com/mateo627/ai-research-pretraining-datasets/blob/main/docs/ei3/TRACKS.md) and [study](https://github.com/mateo627/ai-research-pretraining-datasets/blob/main/docs/ei3/README.md) are on GitHub.

- [Did the model improve?](./notes/sampler.html) compares two saved runs of the same frozen Lean prover. Inspect all nine problems either run solved, switch to first attempts and download the underlying comparison.
- [Two page views, one increment](https://mateocaff.com/notes/counter.html) replays a lost update from [pg-lockstep](https://github.com/mateo627/pg-lockstep). Compare where each session waits and [run the SQL in PostgreSQL](https://github.com/mateo627/pg-lockstep/blob/main/docs/counter.md).
- [Why did four loops solve fewer problems?](https://mateocaff.com/notes/four-loops.html) shows all six losses and both gains. A shared proof shows how an extra sample at two loops became a first-try win at four.
- [Checkout timeout](https://mateocaff.com/notes/checkout.html) replays a controlled payment fault from the [recovery benchmark](https://github.com/mateo627/agent-failure-recovery-bench). With duplicate protection enabled, both compared policies recovered in 120/120 simulations. With it disabled, checkpoint retries recovered in 31 and verification in 120.
- [Binary search challenge](https://mateocaff.com/notes/weak-test.html) compares the ability of different tests to expose three defects from the [coding agent benchmark](https://github.com/mateo627/coding-agent-reliability-bench).
- [Nine Lean runs](https://mateocaff.com/notes/results.html) contains the same scores as the [versioned evaluation bundle](https://github.com/mateo627/ai-research-pretraining-datasets/releases/tag/lean-eval-v1.0.0).
- The [interactive experiment](https://mateocaff.com/#experiment) replays recorded outputs from [the 15-model RECUR gate study](https://mateocaff.com/notes/gate.html). The token starts at position 2 with a closed gate and a lit lamp. For each of 15 initializations, the page stores the original score and mean scores after swapping the gate and lamp activations. A score above 0.5 predicts movement.
- [Experience](https://mateocaff.com/#experience) summarizes past work at Delcon USA (remote contract, July 6 to December 2, 2026), Eguia Marcas y Patentes (January to June 2026), Goodies S.A. (July to December 2024), and Centro de Iniciativa Urbana (March to June 2024).
- [Research notes](https://mateocaff.com/#research) link to Lean 4 B200 scorecards, verifier audit reports, the [UCEMA April 2026 conference talk](https://ucema.edu.ar/evento/desplazamiento-laboral-por-agi), and replay instructions.
- [Open-source repositories](https://mateocaff.com/#open-source) includes 32 public code repositories across evaluation, security, PostgreSQL, infrastructure, and tooling.

## Project views

Open [research](https://mateocaff.com/#projects=research), [security](https://mateocaff.com/#projects=security), [databases](https://mateocaff.com/#projects=postgres), [infrastructure](https://mateocaff.com/#projects=infra), [tools](https://mateocaff.com/#projects=tooling) or [all 30](https://mateocaff.com/#projects=all&show=all). Choose **Copy view link** on the website to include your current search in a URL fragment. Typing alone keeps the search out of the URL. Local copies can link to views within the file.

## Interactive reports

- [Gate and lamp](./notes/gate.html) compares two internal interventions across 15 runs.
- [Proof choices](./notes/predictor.html) separates variable names from logical structure.
- [Loop limits](./notes/loops.html) compares readout rules over 32 steps.
- [Compute](./notes/compute.html) shows which assumptions drive the training and inference cost estimates.

Each report includes its observations, calculations, fonts and font licenses. Open it offline in a browser. Select **Link to these settings** for a public URL containing only the selected experimental controls. No server receives the fragment.

## Reproduce the sampler study

[Download the replay kit](./downloads/Sampler-replay.zip) or [follow the replay instructions](https://github.com/mateo627/ai-research-pretraining-datasets/blob/main/docs/SAMPLER_AUDIT.md). The two recorded scorecards come from revision `62e2228746ce64082a69228c7fda381837f83cb5`. The JSON export from the page matches the output of `python scripts/compare_sampler_runs.py --json` after parsing. The demo links to the exact lines for each winning proof. It includes all nine problems even if JavaScript is disabled.

## Files and deployment

Open `index.html` directly to inspect the site. The page uses local styles, scripts, fonts and rendered illustrations. The experiment switches between predicted positions using the original 15 recorded score triples. The reports in [notes](./notes/) work offline. The font licenses are in [fonts](./fonts/). GitHub Pages serves the `main` branch from the repository root.

- [RESUME (PDF)](./Mateo-Cafferata-CV-en.pdf)
- [Contact](https://mateocaff.com/#contact)

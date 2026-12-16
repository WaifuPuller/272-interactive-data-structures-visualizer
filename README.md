# Interactive Data Structures Visualizer

A small **React + SVG educational visualizer** for stepping through stack/queue operations, binary-search-tree insertion and in-order traversal, and undirected graph BFS/DFS. Traces are generated **in the browser** from the supplied input; the Node HTTP server only serves static assets. There is no backend state storage, code execution service or account system.

## Features

- **Stack:** show push followed by pop operations (last-in-first-out).
- **Queue:** show enqueue followed by dequeue operations (first-in-first-out).
- **Tree:** insert values into a binary search tree and show the in-order traversal, including comparison steps.
- **Graph:** build an undirected graph from edge pairs, then animate breadth-first or depth-first visit order, including disconnected components.
- Step forward/back, restart, play and pause with highlighted current nodes.
- Change input or mode to generate a new trace; all frame data is local and temporary.

## Requirements and run

- Node.js **24+** recommended (matching original project instructions; modern runtime features such as `structuredClone` are used).
- npm, and a modern browser supporting SVG and contemporary JavaScript.

From the **repository root**:

```bash
npm ci
npm test
npm start
```

The `start` script runs `npm run build` (esbuild bundles `app.jsx` into `public/app.js`) and then starts `server.mjs` on **http://127.0.0.1:3030**. The generated `public/app.js` is excluded by `.gitignore` and should not be committed. Run `npm run build` separately to regenerate it after frontend edits.

## Try the visualizer

### Stack and Queue

Choose Stack or Queue, enter:

```text
5, 3, 8, 2, 4
```

Use Next or Play to view insertion and removal. Final stack removal order is `4 → 2 → 8 → 3 → 5`; final queue removal order is `5 → 3 → 8 → 2 → 4`.

### Binary search tree

Choose Tree and enter `5, 3, 8, 2, 4, 7, 9`. The trace shows comparisons, insertions and in-order visits. The final in-order output is `2 → 3 → 4 → 5 → 7 → 8 → 9`. Layout positions use value rank and insertion depth; it is an illustrative graph drawing, not a general-purpose tidy-tree layout algorithm.

### Graph traversal

Choose Graph and enter edges such as:

```text
1-2, 1-3, 2-4, 3-5, 4-6, 5-6
```

Switch between BFS and DFS. Edges are **undirected**, and the traversal starts at the first encountered vertex, then visits any disconnected components in input order. Duplicate edges do not add duplicate displayed lines.

## Input constraints

- Linear structures and trees accept **1–10 distinct integers from 0 to 99**, separated by commas or whitespace.
- Graph mode accepts at most **16 edge tokens**, written `a-b`, with endpoints expressed as one or two digits and no self-loops. It supports at most **10 distinct vertices**.
- Invalid or empty input displays a validation message rather than frames.
- Graph positions are arranged around an oval. Traversal order depends on **edge/vertex insertion order**, rather than a canonical sorted neighbor order.

## Architecture

```mermaid
flowchart TD
    USER["Browser inputs and playback controls"] --> APP["React UI (app.jsx)"]
    APP -->|"trace(mode, input, algorithm)"| TRACE["Pure trace builder (lib.mjs)"]
    TRACE --> STACK["Stack/Queue operations"]
    TRACE --> TREE["BST insert and in-order visits"]
    TRACE --> GRAPH["Undirected BFS/DFS"]
    STACK --> FRAMES["Immutable snapshot frames"]
    TREE --> FRAMES
    GRAPH --> FRAMES
    FRAMES --> APP
    APP --> SVG["SVG nodes, edges and active-step highlight"]
    SERVER["Node server.mjs: static files"] --> APP
```

## Project layout

- `app.jsx` — React state, controls, frame playback and SVG drawing.
- `lib.mjs` — structure parsing, traversal and trace snapshot generation.
- `server.mjs` — minimal HTTP server listening on 127.0.0.1:3030 and serving only `/`, `/app.js` and `/style.css`.
- `public/index.html`, `public/style.css` — static page shell and styling.
- `test.mjs` — Node built-in test runner assertions for expected orders and invalid inputs.
- `package.json`, `package-lock.json` — npm scripts and dependency lock.
- `.gitignore` — excludes generated bundle, dependencies and local environment files.

## Testing and known limitations

Run `npm test` (equivalent to `node --test test.mjs`). The tests exercise representative operations and invalid inputs, but **were not executed as part of this static audit**. No UI snapshot, accessibility, large-graph, browser-matrix or performance validation is claimed.

This is a **visual learning tool**, not a complete algorithm implementation library. The graph BFS queue/DFS stack may contain duplicate pending vertices; visited checks prevent duplicate output. Tree layout is simplified and can show crowded/crossing edges for certain insertions. Playback uses an 850 ms timer subject to normal browser scheduling. Traces exist only in memory; there is no persistence, sharing, export, search or production hosting support. The HTTP server uses relative asset paths, so launch it from the repository root. It is intentionally loopback-only.

## Contributing and license

Contributions are welcome for richer layouts, deterministic traversal controls, accessibility and expanded tests. MIT License — see [LICENSE](LICENSE). Third-party React, esbuild and related packages retain their own licenses.

# PRV Portfolio

For a quick preview with Python installed, open a terminal in this folder and run
`python -m http.server 8080 --directory public`. Visit http://localhost:8080.

The public folder contains the ready-to-serve frontend. Build the worker with
`node build.mjs` using Node.js 22 or newer. Run `npm ci` first if rebuilding
the React components. Output is written to dist/server/index.js.

The static preview does not send messages. The contact endpoint requires the
worker and a private NTFY_TOPIC environment variable on the server. Keep this
value out of the public folder. The .openai hosting configuration identifies
the existing portfolio project.

## GitHub Pages

The repository root mirrors public/ for GitHub Pages. After editing public/, copy its contents to the repository root before pushing. On github.io, the form opens a prefilled email draft. The visitor must send it in their email app.

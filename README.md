# HeriVault demo

Live demo: https://herivault-demo.vercel.app/

A small, working prototype of the HeriVault dashboard. It shows how an architect can spot a wrong material on an old building and choose a replacement, with the cost updating straight away.

Built as a concept project. All materials, prices, and names are sample data.

## Try it in three clicks

1. Click **Resolve** on the Portland Cement row.
2. Click **Choose a replacement**.
3. Click **Use this** on St. Astier. The row turns green and the total updates.

## What it does

- Shows a project's materials, each with a status: Approved, Pending review, or Flagged.
- Calculates the total cost automatically.
- Flags a wrong material with a pop-up that explains why it's a problem.
- Lets the architect choose a replacement, and shows how much the change costs.

## Tools used

- **React**: builds the interface
- **Vite**: runs the project locally and builds it for publishing
- **Tailwind CSS**: styles the interface
- **AI assistance**: Claude was used to write and refine the code. Decisions, testing, and fixes are logged in `PROCESS.md`.

## How to run it on your computer

You need Node.js (version 18 or newer) installed.

1. Open this folder in VS Code.
2. Open the terminal in VS Code: **Terminal** menu, then **New Terminal**.
3. Type `npm install` and press Enter. Wait until it finishes.
4. Type `npm run dev` and press Enter.
5. Open the link it shows (usually `http://localhost:5173`) in your browser.

To stop it, press **Ctrl + C** in the terminal.

## Notes

- The prices for the two alternative lime products are placeholders written for this demo.
- The project has no login and no real data.

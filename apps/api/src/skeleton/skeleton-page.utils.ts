import { localMemberId } from '@kasa/db';

import { callerHeader } from '../identity/header-caller-identity.js';

// the walking skeleton's throwaway page (phase 0.3b): who is asking, their role, one button, the answer and the
// round-trip time. served by the api itself, so it posts to /households on the same origin. it starts with the member
// db:seed-local adds. 0.11's real frontend replaces it.
export const skeletonPage = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>kasa skeleton</title>
<style>
  :root { --bg: #fafaf7; --fg: #1c1c1a; --muted: #5f5f5a; --line: #d6d6cf; --accent: #2f5d50; --error: #a33a2c; }
  @media (prefers-color-scheme: dark) {
    :root { --bg: #161615; --fg: #ecece6; --muted: #a3a39c; --line: #3a3a36; --accent: #7fb8a6; --error: #e48a7c; }
  }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--bg); color: var(--fg); font: 16px/1.5 system-ui, sans-serif; }
  main { max-width: 36rem; margin: 0 auto; padding: 32px 16px; display: flex; flex-direction: column; gap: 16px; }
  h1 { margin: 0; font-size: 1.5rem; }
  p { margin: 0; color: var(--muted); }
  form { display: flex; flex-direction: column; gap: 12px; }
  label { font-weight: 600; }
  input, select { width: 100%; min-height: 48px; padding: 0 12px; font: inherit; color: var(--fg);
    background: var(--bg); border: 1px solid var(--muted); border-radius: 8px; }
  button { min-height: 48px; padding: 0 20px; font: inherit; font-weight: 600; color: var(--bg);
    background: var(--accent); border: 0; border-radius: 8px; cursor: pointer; }
  button:disabled { opacity: 0.5; cursor: progress; }
  output { display: block; min-height: 3rem; padding: 12px; border: 1px dashed var(--line); border-radius: 8px;
    overflow-wrap: anywhere; }
  output.failed { color: var(--error); border-color: var(--error); }
  @media (min-width: 768px) { main { padding-top: 64px; } }
</style>
</head>
<body>
<main>
  <h1>walking skeleton</h1>
  <p>one household goes through the api, postgres, the stand-ins and the fake whatsapp sender, and back.</p>
  <form id="household-form">
    <div>
      <label for="member-id">member id</label>
      <input id="member-id" value="${localMemberId}" autocomplete="off" spellcheck="false" required>
    </div>
    <div>
      <label for="poster-role">their role</label>
      <select id="poster-role">
        <option value="leaver">leaver</option>
        <option value="stayer">stayer</option>
      </select>
    </div>
    <button id="household-send" type="submit">create household</button>
  </form>
  <output id="household-result" aria-live="polite">nothing sent yet.</output>
</main>
<script>
  const form = document.getElementById('household-form');
  const button = document.getElementById('household-send');
  const result = document.getElementById('household-result');
  const memberId = document.getElementById('member-id');
  const posterRole = document.getElementById('poster-role');

  const show = ({ message, failed }) => {
    result.textContent = message;
    result.classList.toggle('failed', failed);
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    show({ message: 'sending…', failed: false });
    const started = performance.now();
    try {
      const response = await fetch('/households', {
        method: 'POST',
        headers: { 'content-type': 'application/json', '${callerHeader}': memberId.value },
        body: JSON.stringify({ posterRole: posterRole.value }),
      });
      const body = await response.json();
      const elapsed = Math.round(performance.now() - started);
      if (response.status === 201) show({ message: 'stored ' + body.id + ' in ' + elapsed + ' ms', failed: false });
      else show({ message: response.status + ': ' + body.error, failed: true });
    } catch (error) {
      show({ message: 'the api did not answer: ' + error.message, failed: true });
    } finally {
      button.disabled = false;
    }
  });
</script>
</body>
</html>
`;

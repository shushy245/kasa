// the walking skeleton's throwaway page (phase 0.3b): one text box, one button, the answer and the round-trip time.
// served by the api itself, so it posts to /pings on the same origin. 0.11's real frontend replaces it.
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
  textarea { width: 100%; min-height: 6rem; padding: 12px; font: inherit; color: inherit; background: transparent;
    border: 1px solid var(--line); border-radius: 8px; resize: vertical; }
  button { min-height: 48px; padding: 0 20px; font: inherit; font-weight: 600; color: var(--bg);
    background: var(--accent); border: 0; border-radius: 8px; cursor: pointer; }
  button:disabled { opacity: 0.5; cursor: progress; }
  output { display: block; min-height: 3rem; padding: 12px; border: 1px dashed var(--line); border-radius: 8px;
    overflow-wrap: anywhere; }
  output.failed { color: var(--error); border-color: var(--error); }
  @media (min-width: 768px) { main { padding-top: 64px; } form { flex-direction: row; align-items: flex-end; }
    form > div { flex: 1; } }
</style>
</head>
<body>
<main>
  <h1>walking skeleton</h1>
  <p>one ping goes through the api, postgres, the stand-ins and the fake whatsapp sender, and back.</p>
  <form id="ping-form">
    <div>
      <label for="ping-text">ping text</label>
      <textarea id="ping-text" name="text" maxlength="4096" required>hello from the skeleton</textarea>
    </div>
    <button id="ping-send" type="submit">send ping</button>
  </form>
  <output id="ping-result" aria-live="polite">nothing sent yet.</output>
</main>
<script>
  const form = document.getElementById('ping-form');
  const button = document.getElementById('ping-send');
  const result = document.getElementById('ping-result');
  const text = document.getElementById('ping-text');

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
      const response = await fetch('/pings', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ text: text.value }),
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

// Copy the message text to clipboard and show status
document.addEventListener('DOMContentLoaded', function(){
  const msgEl = document.getElementById('message');
  const btn = document.getElementById('copyBtn');
  const status = document.getElementById('status');

  btn.addEventListener('click', async () => {
    const text = msgEl.textContent || '';
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Copied to clipboard';
      setTimeout(()=>status.textContent='',2000);
    } catch (e) {
      // Fallback for older browsers
      try {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); document.body.removeChild(ta);
        status.textContent = 'Copied to clipboard';
        setTimeout(()=>status.textContent='',2000);
      } catch (err) {
        status.textContent = 'Copy failed';
      }
    }
  });
});

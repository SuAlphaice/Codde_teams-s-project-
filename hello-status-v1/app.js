// Minimal interactive bit so the page is demonstrably alive
document.getElementById('stamp').addEventListener('click', function(){
  const el = document.getElementById('log');
  const t = new Date().toISOString();
  el.textContent = 'Stamped at ' + t;
});

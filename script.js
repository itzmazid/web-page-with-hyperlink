const container = document.getElementById('btnContainer');
buttons.forEach(b => {
  if (!b.url || b.url === "" || b.url === "#") return;
  
  const a = document.createElement('a');
  a.href = b.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.className = `btn icon-btn ${b.color}`;
  
  const i = document.createElement('i');
  i.className = b.icon;
  a.appendChild(i);
  
  container.appendChild(a);
});

(() => {
  const copy = document.querySelector('[data-andy-id]');
  if(!copy)return;
  copy.addEventListener('click',async()=>{
    const en=document.documentElement.lang==='en';
    try {
      await navigator.clipboard.writeText('AIPMAndy');
      copy.nextElementSibling.textContent=en?'Copied':'已复制';
    } catch {
      copy.nextElementSibling.textContent=en?'Select and copy AIPMAndy':'请手动选中并复制 AIPMAndy';
    }
  });
})();

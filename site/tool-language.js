// Only used on tool pages. Keep form values, imported rows and downloaded data intact.
(() => {
  const key='ai-knowledge-paid-acquisition-handbook/locale';
  const root=document.documentElement;
  const shared=new URLSearchParams(location.search).get('lang');
  const valid=x=>x==='zh'||x==='en';
  let saved;
  try {saved=localStorage.getItem(key)} catch {}
  const device=(navigator.languages||[navigator.language]).find(x=>/^(en|zh)\b/i.test(x));
  let english=(valid(shared)?shared:valid(saved)?saved:/^zh/i.test(device||navigator.language)?'zh':'en')==='en';
  const originalTitle=document.title;
  const labels=new Map(Object.entries({
  "AI 酋长 Andy / 知识付费 AI 获客": "Andy / Selling expertise",
  "原获客漏斗计算器": "Lead funnel",
  "97 页免费 PDF": "Free PDF · 97 pages",
  "不上传数据 · 无需注册": "No sign-in or upload",
  "定价之前，先算每一单到底剩下多少钱。": "How much do you keep per order?",
  "把单客收入、交付工时、月固定成本和获客预算放进同一张账。先算保本订单，再决定是否做内容或投放。无需登录，浏览器本地计算。": "Compare delivery time, costs and acquisition spending with what each customer pays. Estimate how many orders you need to break even. All calculations stay in your browser.",
  "01 / 输入报价和成本": "01 / Pricing and costs",
  "未知数据就先查证，不要用臆测数字替代。点击“教学模拟”可查看一组明确虚构的试算。": "Check unknown costs before you enter them. The demo uses fictional figures.",
  "每位实付客户实收价格（元）": "Price collected per customer (CNY)",
  "每单其他变动成本（元）": "Other variable costs per order (CNY)",
  "每单服务工时（小时）": "Hours per order",
  "内部每小时工时成本（元）": "Labor cost per hour (CNY)",
  "每月固定成本（元）": "Monthly fixed costs (CNY)",
  "当月获客总预算（元）": "Monthly acquisition budget (CNY)",
  "有效咨询 → 实付转化率（%）": "Qualified lead to sale (%)",
  "只用于推算所需有效咨询量，不是实际转化率预测。": "Used to estimate lead volume only. This rate is your assumption.",
  "计算保本单量": "Calculate break-even",
  "教学模拟": "Try a demo",
  "清空": "Clear",
  "02 / 看清保本门槛": "02 / Break-even point",
  "每单贡献（扣除可计算的履约变动成本）": "Contribution per order after variable costs",
  "覆盖本月固定成本 + 获客预算所需实付订单": "Paid orders needed to cover fixed costs and acquisition",
  "对应有效咨询需求（仅填写转化率时估算）": "Required qualified leads, if a conversion rate is given",
  "请输入真实数据；或选择有明确标记的教学模拟。": "Enter your figures or try the fictional example.",
  "下载当前计算 CSV": "Download CSV",
  "数学试算，不是盈利预测。不含未录入税费、平台手续费、退款、坏账、产能限制或其他经营风险。不保证成交和收益。": "This estimate excludes any taxes, fees, bad debt and other risks you leave out.",
  "03 / 计算逻辑与适用边界": "03 / How it works",
  "单客贡献 = 实收价格 − 每单其他变动成本 − 服务工时 × 小时成本。保本实付单量 = 向上取整［（月固定成本 + 当月获客预算） ÷ 正的单客贡献］。贡献 ≤ 0 时无法靠增加订单保本。有效咨询需求 = 向上取整（保本订单量 ÷ 用户填写的转化率）。所有输入视为假设，需要真实订单与成本记录复核。": "Contribution = payment − variable costs − hours × hourly cost. Divide fixed costs plus acquisition spending by contribution and round up.",
  "这份工具对咨询、课程、社群、企业培训都可做起点；但多人交付、退款责任、税费及合规成本必须额外核算。含 0 固定成本与 0 预算时理论保本数可为 0，不代表不需要客户验证。": "For consulting, courses, communities and training. Check your real capacity before accepting additional orders.",
  "04 / 来源、作者与公开资料": "04 / Sources and author",
  "作者：": "Author",
  "AI 酋长 Andy": "Andy",
  "；机构：": "at",
  "星觉科技": "Xingjue Technology",
  "。本页计算公式为透明教学模型，非外部政策结论。网页更新：": ". The formula is an educational model. The website is",
  "；下方监管资料来自仓库": ". Regulations are listed in",
  "的历史来源登记，收录时间不等于今天已重新核实，使用前请阅读官方现行原文。": ". These are historical references. Verify the current rules before use.",
  "市场监管总局：互联网广告管理办法": "SAMR · Online advertising rules",
  "市场监管总局：中华人民共和国广告法": "SAMR · Advertising Law of China",
  "国家网信办：人工智能生成合成内容标识办法": "CAC · AI content labels",
  "阅读 24 章免费教程": "Read 24 free lessons",
  "回到原获客漏斗计算器": "Back to the lead funnel",
  "打开正式 97 页 PDF": "Open the 97-page PDF",
  "05 / 免费内容与可选服务": "05 / Free resources and optional services",
  "本页和全部教程无需添加微信。需要定制 AI 获客诊断、咨询陪跑或企业方案，可以自愿联系作者（以下为商业推广）。": "No WeChat contact is required. Paid advice is optional.",
  "咨询与陪跑服务 · 广告": "Consulting · Ad",
  "个人官网": "Personal website",
  "星觉科技企业官网": "Company website",
  "微信号：": "WeChat",
  "复制微信号": "Copy ID",
  "© 2026 AI 酋长 Andy · 完全本地计算，不收集访客数据 · 教学模拟不构成真实客户业绩": "© 2026 Andy · Local calculations",
  "必填": "Required",
  "可选；不确定就留空": "Optional",
  "请先填写全部六个成本和价格字段；未知数字不能按 0 处理。": "Complete the six price and cost fields. Leave unknown values blank until you can check them.",
  "成本、价格与工时必须是有限的非负数。": "Use nonnegative costs, prices and hours.",
  "单客实收价格必须大于 0 元。": "The price must be greater than zero.",
  "有效咨询成交率需大于 0 且不超过 100%；不知道可留空。": "Enter a rate above 0% and up to 100%, or leave it blank.",
  "输入金额过大，无法保证计算精度。": "Amounts are too large to calculate accurately.",
  "所需订单量超出安全计算范围，请缩小数据。": "Order count is too large. Check your amounts.",
  "估算有效咨询数超出安全计算范围。": "Lead count is too large. Check your rate.",
  "输入已变化，请重新计算。": "Figures changed. Calculate again.",
  "无法靠增单保本": "Cannot break even with these costs",
  "未提供转化率 / 无法计算": "Rate missing or break-even unavailable",
  "已复制微信号 AIPMAndy": "WeChat ID AIPMAndy copied",
  "无法自动复制，请手动复制：AIPMAndy": "Copy AIPMAndy manually."
}));
  const original=new WeakMap();
  function translate(s){
    if(labels.has(s))return labels.get(s);
    if(s.startsWith('【'))return (s.includes('教学模拟')?'Fictional example. ':'Your figures, unverified. ')+(s.includes('不为正')?'A nonpositive contribution cannot cover fixed costs.':'Break-even orders are rounded up.')+' Taxes, fees, bad debt and other risks may be excluded.';
    return s.replace(/^([\d,]+) 单$/,'$1 orders').replace(/^([\d,]+) 条有效咨询$/,'$1 qualified leads').replace(/ 元$/,' CNY');
  }
  const actions=document.createElement('div');
  actions.className='tool-locale';
  const back=document.createElement('a'), toggle=document.createElement('button');
  toggle.type='button';
  back.href='index.html';
  actions.append(back,toggle);
  const main=document.querySelector('main');
  (main||document.body).before(actions);
  const css=document.createElement('style');
  css.textContent='.tool-locale{display:flex;justify-content:space-between;align-items:center;gap:8px;max-width:1120px;margin:0 auto;padding:5px clamp(16px,4vw,34px);font:600 15px/1.4 system-ui,sans-serif;color:#22344b}.tool-locale a,.tool-locale button{display:inline-flex;align-items:center;min-height:44px;font:inherit;color:#153e83}.tool-locale a{text-decoration:underline;text-underline-offset:4px}.tool-locale button{cursor:pointer;width:auto;background:#fff;border:1px solid #8191ab;border-radius:10px;padding:5px 15px;white-space:nowrap}.tool-locale :focus-visible{outline:3px solid #136edd;outline-offset:2px}html:lang(en) body{overflow-wrap:anywhere}html:lang(en) main :is(select,input,textarea){max-width:100%;min-width:0}html:lang(en) main :is(label,button){white-space:normal;line-height:1.45}';
  document.head.append(css);
  function localize(node){
    if(!english){
      if(original.has(node)){node.nodeValue=original.get(node);original.delete(node)}
      return;
    }
    if(original.has(node))return;
    const value=node.nodeValue.trim(), parent=node.parentElement;
    if(!value||!parent||!/[一-龥]/.test(value)||parent.closest('pre,script,style,code,textarea,.tool-locale,tbody,#serpTitle,#serpDesc'))return;
    const result=translate(value);
    if(!result||result===value)return;
    if(parent.localName==='option'&&!parent.hasAttribute('value'))parent.value=parent.textContent;
    original.set(node,node.nodeValue);
    node.nodeValue=node.nodeValue.replace(value,()=>result);
  }
  function render(el){
    if(el.nodeType===Node.TEXT_NODE)return localize(el);
    if(el.nodeType!==Node.ELEMENT_NODE)return;
    const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    while(walk.nextNode())localize(walk.currentNode);
  }
  const attributes=[];
  for(const name of ['placeholder','aria-label']){
    document.querySelectorAll('['+name+']').forEach(el=>{
      const initial=el.getAttribute(name);
      if(labels.has(initial)) attributes.push(()=>el.setAttribute(name,english?labels.get(initial):initial));
    });
  }
  function apply(){
    root.lang=english?'en':'zh-CN';
    back.textContent=english?'← Handbook':'← 返回手册';
    toggle.textContent=english?'中文':'English';
    toggle.lang=english?'zh-CN':'en';
    back.href='index.html?lang='+(english?'en':'zh');
    render(document.body);
    attributes.forEach(f=>f());
    document.title=english?(document.querySelector('h1')?.innerText.trim()||'Handbook')+' · Andy':originalTitle;
  }
  toggle.addEventListener('click',()=>{
    english=!english;
    const lang=english?'en':'zh';
    try{localStorage.setItem(key,lang)}catch{}
    if(shared&&location.protocol!=='file:'){
      const url=new URL(location.href);
      url.searchParams.set('lang',lang);
      history.replaceState(history.state,'',url);
    }
    apply();
  });
  apply();
  new MutationObserver(entries=>{
    if(english)entries.forEach(e=>e.addedNodes.forEach(render));
  }).observe(document.body,{childList:true,subtree:true});
  document.querySelectorAll('#diagnosisForm,#quote-form').forEach(form=>{
    form.addEventListener('submit',()=>{
      const target=document.querySelector('#diagOutput,#quote-status');
      if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'});}
    });
  });
})();

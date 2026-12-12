(() => {
  'use strict';
  const start = document.querySelector('#first-task');
  if (!start) return;
  const one = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const meta = document.documentElement;
  const languageKey = 'ai-knowledge-paid-acquisition-handbook/locale';
  const query = new URLSearchParams(location.search);
  let lang = document.documentElement.lang === 'en' ? 'en' : 'zh';
  const say = (cn,en) => lang === 'en' ? en : cn;
  const menu = one('.deck-menu');
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  document.addEventListener('click', e => {
    if(!menu.contains(e.target) || e.target.closest('a')) menu.open = false;
  });
  document.addEventListener('focusin', e => { if(!menu.contains(e.target)) menu.open = false; });
  let timer = 0;
  function tell(message) {
    const el = one('#deck-toast');
    el.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(() => { el.textContent = ''; },3200);
  }
  async function copy(value, success) {
    try { await navigator.clipboard.writeText(value); tell(success); return true; }
    catch {
      const modal = one('#deck-copy'), input = modal.querySelector('textarea');
      input.value = value;
      if (!modal.showModal) { window.prompt(say('请手动复制','Copy manually'),value); return; }
      modal.showModal();
      input.focus(); input.select();
    }
  }
  one('[data-copy-id]')?.addEventListener('click',() => copy('AIPMAndy',say('已复制微信号 AIPMAndy','WeChat ID copied · AIPMAndy')));
  const choices = all('[data-pick]');
  const options = ['consulting','workshop','community'];
  let position = Math.max(0,options.indexOf(query.get('sample')));
  function choose(index) {
    position = index;
    start.dataset.step = index;
    choices.forEach((b,i) => b.setAttribute('aria-pressed',String(i === index)));
    all('[data-panel]').forEach(n => n.hidden = Number(n.dataset.panel) !== index);
    paint();
  }
  choices.forEach((el,i) => el.addEventListener('click',() => choose(i)));
  function publicLink(){
    const target = new URL(one('link[rel="canonical"]').href);
    target.searchParams.set('lang',lang);
    target.searchParams.set('via','share');
    if(options[position]) target.searchParams.set('sample',options[position]);

    return target.toString();
  }
  all('[data-share]').forEach(btn => btn.addEventListener('click',() => copy(publicLink(),say('分享链接已复制','Share link copied'))));
  const localized = ['知识付费 AI 获客 · 需求验证与报价','Selling expertise · Validate demand and price your offer'];
  function language(){
    meta.lang = say('zh-CN','en');
    document.title = localized[Number(lang==='en')];
    one('meta[name="description"]').content = say('把咨询问题做成免费试用样品，再核算报价和获客成本。含 24 章课程、30 天行动表和可下载模板。','Turn a client question into a free sample. Validate interest, calculate acquisition costs and prepare a quote.');
    one('[data-language]').setAttribute('aria-label',say('EN · Switch to English','中文 · 切换至中文'));
    all('[data-english]').forEach(n => {
      if(!n.dataset.chinese) n.dataset.chinese=n.textContent;
      n.textContent = say(n.dataset.chinese,n.dataset.english);
    });
    all('[data-en-placeholder]').forEach(n => {
      if(!n.dataset.zhPlaceholder) n.dataset.zhPlaceholder = n.placeholder;
      n.placeholder = say(n.dataset.zhPlaceholder,n.dataset.enPlaceholder);
    });
    choose(position);
  }
  one('[data-language]').addEventListener('click',() => {
    lang = say('en','zh');
    try { localStorage.setItem(languageKey,lang); } catch {}
    if(query.has('lang') && location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.set('lang',lang); history.replaceState(history.state,'',url);
    }
    language();
  });
  function paint() {}
  language();
  // Entries and draft text live in this page only. Event names carry no input values.
  function installWorksheet(config) {
    const panel=one('#worksheet');
    if(!panel)return;
    const by=id=>one('#wk-'+id);
    const inputs=all('#wk-form input');
    const text=v=>Array.isArray(v)?say(...v):v;
    const example=()=>config.example.map(text);
    const form=by('form'), request=by('ask');
    const source=query.get('via')==='share'?'share':!document.referrer?'direct':document.referrer.startsWith(location.origin+'/')?'internal':'referral';
    const events=Object.create(null);
    function record(action){
      events[action]=(events[action]||0)+1;
      panel.dispatchEvent(new CustomEvent('freekit:activity',{bubbles:true,detail:{source,action,count:events[action],tool:config.code}}));
    }
    const invalidLink=query.has('exercise')&&query.get('exercise')!=='1';
    let current=position;
    let usedExample=false, complete=false, changed=false, resultText='';
    const drafts=new Map();
    const labels=()=>Array.isArray(config.form[0][0])?config.form[position]:config.form;
    const label=()=>config.sections?text(config.sections[position]):
      choices[position]?.innerText.replace(/^\d+\s*/,'').trim()||say('单笔成本','Unit costs');
    const choice=()=>text(config.steps[position]);
    const trimValues=()=>inputs.map(input=>input.value.trim());
    function clearError(where){
      by(where===request?'ask-error':'error').textContent='';
      where.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));
    }
    function error(where,input,message){
      by(where===request?'ask-error':'error').textContent=message;
      input.setAttribute('aria-invalid','true');input.focus();
    }
    function check(){
      clearError(form);
      const vals=trimValues();
      for(let n=0;n<vals.length;n++){
        const raw=vals[n], name=text(labels()[n]), kind=inputs[n].inputMode;
        if(!raw)return error(form,inputs[n],say('请填写「'+name+'」。','Enter a value for “'+name+'”.'));
        if(kind==='numeric'&&(!/^\d{1,9}$/.test(raw)||(!n&&Number(raw)===0)))
          return error(form,inputs[n],say(n?'请输入不超过九位的非负整数。':'样本数须为大于零的整数，最多九位。',n?'Use zero or a positive whole number, up to nine digits.':'Use a positive sample size, up to nine digits.'));
        if(kind==='decimal'&&(!/^\d{1,8}(?:\.\d{1,2})?$/.test(raw)||((!n||config.operation==='orders')&&Number(raw)===0)))
          return error(form,inputs[n],say('请检查「'+name+'」。金额最多八位整数、两位小数，售价和单笔贡献须为正。','Check “'+name+'”. Use up to eight digits and two decimals. Sale price and contribution must be positive.'));
        if(kind==='text'&&raw.length<2)
          return error(form,inputs[n],say('请把「'+name+'」写得更具体。','Add a little detail to “'+name+'”.'));
      }
      if(config.operation==='rate'&&Number(vals[1])>Number(vals[0]))
        return error(form,inputs[1],say('第二项应是第一项的子集，不能超过总数。','The second count cannot exceed the first.'));
      return true;
    }
    function outcome(values){
      const [a,b,c]=values, next=choice();
      const percent=Number(b)/Number(a)*100;
      const value=percent>0&&percent<.01?'<0.01':percent<100&&percent>99.99?'>99.99':String(Number(percent.toFixed(2)));
      const basis=text(labels()[1])+' '+b+' ÷ '+text(labels()[0])+' '+a;
      return [value+'%',basis,[Number(b)===0?
        say('先核对记录是否完整，再排查没有转化的原因。','Check for missing records before interpreting a zero result.'):
        say('这是本次样本的观察值。下次只改一个条件，按相同口径复查。','This is one sample. Change one thing and repeat with the same definition.'),next]];
    }
    function draw(){
      const vals=complete?trimValues():example();
      const [headline,basis,items]=outcome(vals);
      const kind=complete&&!usedExample?say('本次结果','Your result'):say('教学示例','Worked example');
      by('label').textContent=kind;
      by('head').textContent=headline;
      by('basis').textContent=basis;
      by('meter').style.width=(Number(vals[1])/Number(vals[0])*100)+'%';
      by('list').replaceChildren(...items.map(item=>{
        const li=document.createElement('li');li.textContent=item;return li;
      }));
      by('feedback').textContent=changed?say('输入已改变。重新提交前显示示例。','Inputs changed. Showing the example until you submit again.'):'';
      resultText=[text(config.title),kind+' · '+label(),headline,basis,...items.map((s,i)=>(i+1)+'. '+s),'',say('练习来源','Exercise')+' · '+one('link[rel="canonical"]').href].join('\n');
    }
    function refresh(){
      clearError(form);clearError(request);
      if(current!==position){
        drafts.set(current,{values:trimValues(),usedExample,complete,changed});
        const old=drafts.get(position);current=position;
        usedExample=!!old?.usedExample;complete=!!old?.complete;changed=!!old?.changed;
        inputs.forEach((input,n)=>input.value=old?.values[n]||'');
        resetPreview();
      }
      labels().forEach((name,i)=>{
        by('label-'+i).textContent=text(name);
        inputs[i].placeholder=say('例如，','e.g. ')+example()[i];
        if(usedExample)inputs[i].value=example()[i];
      });
      by('goal').placeholder=text(config.ask);
      by('choice').textContent=label();
      if(query.has('exercise')){
        by('received').hidden=false;
        by('received').textContent=invalidLink?say('这个版本的链接无法识别。可以从当前示例开始。','Unknown link version. Start with the current example.'):
          say('你打开的是公开练习。用下方示例试一次，或直接填自己的信息。','This is a shared exercise. Try the example or use your own inputs.');
      }
      draw();
      if(!by('preview').hidden)draft();
      one('#deck-toast').textContent='';
      const description=one('meta[name="description"]').content;
      const title=document.title;
      for(const [key,value]of Object.entries({'og:title':title,'og:description':description,'og:locale':say('zh_CN','en_US'),'twitter:title':title,'twitter:description':description})){
        const tag=one('meta[property="'+key+'"],meta[name="'+key+'"]');
        if(tag)tag.content=value;
      }
    }
    function show(){
      draw();
      const output=by('output');
      output.focus({preventScroll:true});
      if(output.getBoundingClientRect().bottom>innerHeight-30||output.getBoundingClientRect().top<85)
        output.scrollIntoView({block:'start'});
    }
    form.addEventListener('input',()=>{
      clearError(form);usedExample=false;changed=changed||complete;complete=false;draw();
    });
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(!check())return;
      complete=true;changed=false;show();
      record(usedExample?'example':'activation');
      if(!usedExample&&source==='share')record('share_activation');
    });
    by('example').addEventListener('click',()=>{
      clearError(form);
      inputs.forEach((input,i)=>input.value=example()[i]);
      usedExample=true;complete=true;changed=false;show();record('example');
    });
    by('copy').addEventListener('click',async()=>{
      if(await copy(resultText,say('结果已复制','Result copied')))record('result_copy');
    });
    by('download').addEventListener('click',()=>{
      const a=document.createElement('a');
      const file=new Blob(['\uFEFF',resultText],{type:'text/plain;charset=utf-8'});
      const url=URL.createObjectURL(file);
      a.href=url;a.download=languageKey.split('/')[0]+'-exercise.txt';
      a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
      by('feedback').textContent=say('已请求下载。请查看浏览器下载列表。','Download requested. Check your browser downloads.');
      record('result_download_request');
    });
    by('share').addEventListener('click',async()=>{
      const url=new URL(publicLink());
      url.searchParams.set('via','share');
      url.searchParams.set('exercise','1');
      url.hash='worksheet';
      if(await copy(url.href,say('已复制练习链接，未附带输入内容','Exercise link copied without your entries')))record('exercise_link_copied');
    });
    function resetPreview(){
      clearError(request);by('preview').hidden=true;by('text').value='';
    }
    function draft(){
      const time=by('time').selectedOptions[0].textContent.trim();
      by('text').value=[
        say('Andy 你好，我想咨询','Hi Andy, I’d like to discuss ')+text(config.subject)+' · '+label(),
        say('希望解决的问题','My goal')+' — '+by('goal').value.trim(),
        say('希望开始的时间','Preferred start')+' — '+time,
        say('想先确认适合的服务、交付内容、时间与费用。','Could we confirm the scope, deliverables, timing and fees?'),
        say('练习来源','Exercise')+' · '+one('link[rel="canonical"]').href
      ].join('\n');
      by('text').scrollTop=0;
    }
    request.addEventListener('input',resetPreview);
    request.addEventListener('submit',e=>{
      e.preventDefault();resetPreview();
      if(by('goal').value.trim().length<4)
        return error(request,by('goal'),say('请用一句话写下希望解决的问题。','Describe the specific problem in one sentence.'));
      if(!by('time').value)
        return error(request,by('time'),say('请选择希望开始的时间。','Choose a preferred start time.'));
      draft();by('preview').hidden=false;by('text').focus();by('text').setSelectionRange(0,0);by('text').scrollTop=0;record('brief_ready');
    });
    by('copy-request').addEventListener('click',async()=>{
      if(await copy(by('text').value,say('摘要已复制，尚未发送','Request copied, not sent')))record('brief_copied');
    });
    by('copy-id').addEventListener('click',async()=>{
      if(await copy('AIPMAndy',say('微信号已复制','WeChat ID copied')))record('contact_copy');
    });
    by('offer').addEventListener('click',()=>record('service_open'));
    by('service').addEventListener('toggle',()=>{if(by('service').open)record('consult_interest')});
    one('[data-language]').addEventListener('click',refresh);
    new MutationObserver(()=>{if(current!==position)refresh();}).observe(start,{attributes:true,attributeFilter:['data-step']});
    refresh();record('visit');
    if(source==='share')record('share_open');
  }
  installWorksheet({
  "code": "SAMPLE / FEEDBACK",
  "title": [
    "拿过小样的人，后来付费了吗？",
    "Did sample users become customers?"
  ],
  "operation": "rate",
  "form": [
    [
      "收到小样的人数",
      "People who received a sample"
    ],
    [
      "其中实际付费人数",
      "Of those, how many paid?"
    ]
  ],
  "example": [
    "40",
    "3"
  ],
  "subject": [
    "知识产品与试用转化",
    "Offer design and trial conversion"
  ],
  "ask": [
    "例如，免费诊断和付费服务如何划分",
    "Where should the free sample end?"
  ],
  "steps": [
    [
      "问一位体验者，下一步最需要哪项具体帮助。",
      "Ask one recipient what help they need next."
    ],
    [
      "用一节试听课检验学员能否独立完成作业。",
      "Check whether a trial learner can finish one task alone."
    ],
    [
      "回访一位体验者，确认持续参与的理由。",
      "Ask a trial member what would make them return."
    ]
  ],
  "sections": null
});

})();

// Original evidence, customer disclosures and source documents stay in Chinese.
(() => {
  const strings = new Map(Object.entries({
  "没有匹配的课程，请换个关键词。": "No matching lessons. Try another keyword.",
  "清除筛选": "Clear filters",
  "先选一条知识生意路线": "What will you sell?",
  "选一种主产品，不建议同时卖四种。": "Start with a single offer.",
  "专业咨询": "Consulting",
  "免费诊断清单 → 自愿预约 → 单次诊断 → 深度陪跑": "Free checklist → optional call → diagnosis → ongoing support",
  "线上课程": "Online course",
  "公开示范 → 小班实训 → 系列课程": "Public demo → small workshop → course",
  "付费社群": "Paid community",
  "免费共学 → 主题活动 → 年度权益": "Free study group → focused event → membership",
  "企业培训": "Company training",
  "部门问题 → 可验收试点 → 企业项目": "Team problem → measurable pilot → wider project",
  "点击一张路线卡，查看第一阶段最需要验证什么。": "Choose a route for the first step.",
  "24章，每章都有具体交付物": "24 lessons with concrete outputs",
  "可按关键词和阶段筛选，所有章节直接免费打开。": "Search a topic or filter by stage. The source chapters are in Chinese.",
  "全部阶段": "All stages",
  "起步": "Start",
  "产品": "Product",
  "内容": "Content",
  "渠道": "Channels",
  "转化": "Conversion",
  "交付": "Delivery",
  "优化": "Optimization",
  "获客漏斗与贡献计算器": "Acquisition and contribution calculator",
  "没数据就留空；模拟算例不代表真实经营结果。": "Use verified numbers, or load the fictional teaching example.",
  "输入数据": "Inputs",
  "曝光次数": "Impressions",
  "自愿咨询数": "Voluntary enquiries",
  "有效咨询数": "Qualified enquiries",
  "实付人数": "Paying customers",
  "每位客户实收（元）": "Revenue per customer (CNY)",
  "退款总额（元）": "Refunds (CNY)",
  "获客费用（元）": "Acquisition spend (CNY)",
  "其他变动成本（元）": "Other variable costs (CNY)",
  "服务总工时": "Service hours",
  "每小时工时成本（元）": "Cost per hour (CNY)",
  "计算": "Calculate",
  "模拟演示": "Try an example",
  "清空": "Clear",
  "现金比播放量重要": "Results",
  "填写真实数据后计算。": "Enter your figures, then calculate.",
  "咨询有效率": "Qualification rate",
  "有效咨询到付款": "Qualified to paid",
  "单客获客费用": "Cost per customer",
  "贡献金额（未扣税费及固定成本）": "Contribution before taxes and fixed costs",
  "计算 = 实收 − 退款 − 获客费 − 其他变动成本 − 服务工时×小时成本。不含固定成本与税费。分母为零显示不可计算。": "Subtract refunds, acquisition, variable costs and labor from receipts. A zero denominator gives no rate.",
  "30天行动计划": "30-day action plan",
  "点击打卡，状态仅存储在当前设备浏览器；可导出CSV。": "Progress stays in this browser. Use CSV to keep a copy.",
  "已完成 0 / 30 天": "0 / 30 complete",
  "导出打卡CSV": "Export CSV",
  "清除打卡": "Reset checks",
  "18份AI提示词，即选即复制": "18 AI prompts",
  "不要粘贴未经授权的客户个人资料。": "Use anonymous examples only. The prompt library is in Chinese.",
  "选择任务": "Select a task",
  "复制当前提示词": "Copy prompt",
  "来自传统生意的一个观察": "From a family business",
  "有经验，不等于有人付费。真正解决问题才有价值。": "People pay for a problem solved.",
  "家中有人长期经营传统服务生意。我的观察是：先公开回答常见问题，让读者获得一个小结果，再判断哪些个性化难题需要付费诊断。本段仅是匿名经验，不披露具体行业、城市、亲属、门店或客户数据，也不宣称获客已成功。": "Start by answering a common question in public. Let the reader try the method and request help voluntarily.",
  "22份实操模板免费下载": "Download 22 free templates",
  "商业服务 / 广告 · 自愿选择": "Optional paid services · Ad",
  "把知识变成真正有人愿意购买的交付": "Apply the method to a specific offer",
  "本开源教程和所有模板完全免费。需要结合具体项目做AI获客诊断、咨询陪跑或企业方案，可联系作者。": "All lessons and worksheets are free. Contact Andy for optional consulting or implementation help.",
  "个人官网": "Personal site",
  "咨询与陪跑服务": "Consulting and coaching",
  "星觉科技企业官网": "Company site",
  "·　微信": "· WeChat",
  "先算清楚：获客不等于涨粉": "Define a qualified lead",
  "选一个愿意付费的细分人群": "Pick a narrow audience",
  "用一页纸验证专业可信度": "Show your work on one page",
  "7个问题做付费需求访谈": "Interview buyers with seven questions",
  "先卖可交付的小产品": "Sell a small deliverable",
  "四种知识付费收入模型": "Compare four revenue models",
  "定位不是懂AI，而是解决一个问题": "Position around a problem",
  "把免费资料做成体验入口": "Create a useful free sample",
  "100个选题里，先验证12个": "Test twelve topics",
  "AI做素材，不替你编事实": "Use AI with verified evidence",
  "小红书：用问题加步骤赢得搜索": "Write a searchable Xiaohongshu post",
  "抖音：让观众在30秒内看到步骤": "Demonstrate a method on Douyin",
  "视频号与公众号：把长线信任做扎实": "Earn trust on WeChat",
  "B站与知乎：长期内容资产": "Build a Bilibili or Zhihu library",
  "Threads/X：高价值短内容换信任": "Write short posts for Threads and X",
  "一页落地页：让客户知道怎么开始": "Design a landing page",
  "设计自愿咨询入口": "Invite voluntary enquiries",
  "第一次诊断：不急着卖大单": "Run a discovery call",
  "算对账：获客成本和净贡献": "Calculate acquisition costs",
  "AI答疑：标准化而不冒充真人": "Use AI openly for support",
  "跟进与异议：让选择更容易": "Address objections",
  "交付体系：让客户愿意推荐": "Design a service people recommend",
  "小样本实验和归因": "Test a small sample",
  "30天获客冲刺与90天扩量": "Review at 30 and 90 days",
  "细分客群": "Choose an audience",
  "需求访谈": "Interview a prospect",
  "证据卡": "Collect evidence",
  "产品卡": "Describe the offer",
  "免费资料": "Prepare a sample",
  "首轮内容": "Publish a first piece",
  "本周复盘": "Review the week",
  "渠道选择": "Choose a channel",
  "研究标题": "Study titles",
  "脚本演示": "Film a demo",
  "发布教程": "Post a tutorial",
  "回复真实问题": "Answer real questions",
  "优化免费样品": "Refine the sample",
  "每周复盘": "Weekly review",
  "咨询入口": "Create an enquiry path",
  "诊断演练": "Rehearse discovery",
  "修订FAQ": "Update the FAQ",
  "真实录屏": "Record your process",
  "一页服务说明": "Write a service page",
  "询问客户反馈": "Ask for feedback",
  "交付清单": "Make a delivery checklist",
  "不满意见": "Review complaints",
  "单变量实验": "Test one variable",
  "核算贡献": "Calculate contribution",
  "记录失单": "Document lost deals",
  "授权审核": "Verify permissions",
  "合规检查": "Review compliance",
  "现金复盘": "Review cash",
  "下一月三行动": "Choose three next steps",
  "【完全虚构的教学算例】不得作为作者或任何客户的真实业绩。": "Fictional example. These figures do not represent a client or the author.",
  "请填写所有字段；未知数据不能用空白当0。": "Fill every field. An unknown value cannot be treated as zero.",
  "请填写真实数值或点击模拟演示。": "Enter your data or try the example.",
  "不可计算": "N/A",
  "输入不符合逻辑：人数/退款不应超出上游或实收。": "Check the funnel counts and refund amount.",
  "以下为根据输入数据的数学计算，未扣固定成本与税费；如为模拟值，不是实际业绩。": "Calculated from your inputs, before fixed costs and tax.",
  "开始学习 ↗": "Read lesson ↗",
  "打开保姆级步骤": "Read the lesson",
  "复制微信号": "Copy ID",
  "公司官网": "Company",
  "微信": "WeChat",
  "个人微信：": "WeChat",
  "作者：AI 酋长 Andy": "By Andy",
  "咨询服务": "Consulting",
  "访问个人官网 ↗": "Personal site ↗",
  "访问星觉科技官网 ↗": "Company site ↗",
  "已复制 ✓": "Copied ✓",
  "标记完成": "Mark complete",
  "不可达到": "Not reachable",
  "已保存到当前浏览器。": "Saved in this browser.",
  "按当前假设每单广告后贡献": "Contribution after advertising",
  "当前假设下每单亏损": "Loss per order",
  "当前假设下每单刚好不亏": "Break-even",
  "这一组假设的单笔贡献为正；下一步核对收款、交付、退货和真实订单成本。": "Positive contribution. Check payment, delivery and returns against actual costs.",
  "当前成本结构不能达到你设定的每单目标利润。": "These costs exceed the target margin.",
  "广告获客费吃掉了贡献：先设损失上限，检查真实报价和渠道转化，不要扩大投放。": "Acquisition exceeds available margin. Check the quotes and actual conversion rate before scaling.",
  "广告前单笔贡献已经不为正：先调整售价、供货、物流或费用结构，广告不能修复负贡献。": "There is no contribution before ads. Review product and delivery costs first.",
  "免费诊断清单 → 自愿预约 → 单次诊断 → 深度陪跑。重点验证咨询问题是否具体、本人能否按时交付": "Start with a self-assessment. Invite qualified prospects to book a call if they need it.",
  "公开示范 → 小班实训 → 系列课程。重点验证学员是否愿意实际完成练习": "Teach a short public lesson. Check whether learners can produce a result before planning the full course.",
  "免费共学 → 主题活动 → 年度权益。重点验证持续组织能力和交付频率": "Run a shared exercise. Measure participation before asking for a commitment.",
  "部门问题 → 可验收试点 → 企业项目。重点验证决策人、预算和试点范围": "Agree on a small pilot with one team and define what will count as success.",
  "已复制，可在微信搜索添加": "Search WeChat for this ID.",
  "已复制：AIPMAndy": "ID copied",
  "请手动复制微信号：AIPMAndy": "Select and copy AIPMAndy.",
  "复制失败，请手动复制": "Copy ID again",
  "已复制到剪贴板": "Copied to clipboard",
  "复制失败，请手动选择文本": "Select the text and copy it manually.",
  "复制失败，请手动选取：AIPMAndy": "Copy failed. Select and copy AIPMAndy.",
  "复制失败 · 重试": "Try again"
}));
  const previous = new WeakMap();
  const en = () => document.documentElement.lang === 'en';
  function renderText(node) {
    const value=node.nodeValue.trim();
    if (!value) return;
    if(!en()) {
      if(previous.has(node)) {
        node.nodeValue=previous.get(node);
        previous.delete(node);
      }
      return;
    }
    if (previous.has(node) || !/[\u3400-\u9fff]/.test(value)) return;
    const parent=node.parentElement;
    if(!parent || parent.closest('#worksheet,.deck,.deck-mast,#author-links :is(.lang-cn,.lang-en),#deck-toast,#deck-copy,script,style,textarea,pre,code,dialog')) return;
    let translation=strings.get(value);
    if(!translation) {
      const clean=value
        .replace(/^(\d+)\s*章$/,'$1 lessons').replace(/^第\s*(\d+)\s*章$/,'Lesson $1')
        .replace(/^已完成 (\d+ \/ 30) 天$/,'$1 complete').replace(/^(\d+ \/ \d+) (?:已完成|项已完成|项)$/,'$1 complete')
        .replace(/^(\d+\/\d+) (章|例|个)$/,'$1').replace(/^找到 (.+) 张操作卡$/,'$1 cards')
        .replace(/^(\d+) 单$/,'$1 orders').replace(/^([\d.-]+) 元$/,'CNY $1')
        .replace(/^CHAPTER (\d+).*$/,'Lesson $1').replace(/^CH (\d+) · .+$/,'Lesson $1')
        .replace(/^(\d\d-\d\d) \/ .+$/,'Task $1')
        .replace(/^DAY (\d+) \/ .+$/,'Day $1').replace(/^第 (\d+) 天/,'Day $1')
        .replace(/^(\d+)件样本开卖前预备现金.+$/,'Cash reserve for $1 units. Verify the quotes and payout schedule separately.')
        .replace(/(.+)｜第一步$/,(_,name)=>(strings.get(name)||name)+' · First step')
        .replace(/^(\d+) 个动作 · (\d+) 分钟$/,'$1 actions · $2 min');
      if(clean!==value) translation=clean;
    }
    if (!translation) return;
    if (parent.localName==='option'&&!parent.hasAttribute('value')) parent.value=parent.textContent;
    previous.set(node,node.nodeValue);
    node.nodeValue=node.nodeValue.replace(value,()=>translation);
  }
  function render(tree) {
    if(tree.nodeType===Node.TEXT_NODE){renderText(tree);return;}
    if(tree.nodeType!==Node.ELEMENT_NODE) return;
    const walker=document.createTreeWalker(tree,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()) renderText(walker.currentNode);
  }
  function install() {
    document.querySelectorAll('[data-search]').forEach(a=>{
      const title=a.querySelector('h3')?.textContent;
      if(strings.has(title)) a.dataset.search+=' '+strings.get(title).toLowerCase();
    });
    const placeholders={"search": "Search by topic", "exposures": "Enter a value", "inquiries": "Enter a value", "qualified": "Enter a value", "paid": "Enter a value", "revenue": "Enter a value", "refund": "Enter a value", "adcost": "Enter a value", "cost": "Enter a value", "hours": "Enter a value", "hourprice": "Enter a value"};
    function refresh(){
      render(document.querySelector('main'));
      document.querySelectorAll('footer,aside.author-strip,#toast').forEach(render);
      for(const [key,label] of Object.entries(placeholders)) {
        const input=document.getElementById(key);
        if(!input)continue;
        if(!input.dataset.original)input.dataset.original=input.placeholder;
        input.placeholder=en()?label:input.dataset.original;
      }
    }
    refresh();
    document.querySelector('[data-language]').addEventListener('click',()=>{
      refresh();
      const input=document.getElementById('search');
      if(input?.value)input.dispatchEvent(new Event('input',{bubbles:true}));
    });
    const watch = new MutationObserver(records=>{
      if(!en())return;
      records.forEach(record=>record.addedNodes.forEach(render));
    });
    const toast=document.getElementById('toast');
    if(toast) watch.observe(toast,{childList:true});
    watch.observe(document.querySelector('main'),{subtree:true,childList:true});
  }
  if(document.readyState==='complete') install();
  else window.addEventListener('DOMContentLoaded',install,{once:true});
})();

// Keep large catalogues scannable. Searching or filtering always reveals all matches.
(() => {
  const groups = ["chapters .chapter"];
  const setup = () => {
    for (const selector of groups) {
      const target = document.querySelector('#'+selector);
      if (!target) continue;
      const list = selector.includes(' ') ? target.parentElement : target;
      const section = list.closest('section');
      const expand = document.createElement('button');
      const limit = 6;
      expand.type = 'button';
      expand.className='browse-catalog';
      list.after(expand);
      if (!list.id) list.id=section.id+'-library';
      expand.setAttribute('aria-controls',list.id);
      let open = false;
      function update() {
        const active = section.querySelector('input[type="search"],input[type="text"]')?.value.trim()
          || Array.from(section.querySelectorAll('select')).some(e => e.selectedIndex>0)
          || section.querySelector('.filters button.active:not(:first-child), .case-pill.active:not(:first-child), .stage-pill.active:not(:first-child), .toolbar input:checked, #cardUnfinished:checked');
        const n = list.children.length;
        const full = !!active || n<=limit || open;
        list.classList.toggle('catalog-condensed',!full);
        expand.hidden=!!active || n<=limit;
        expand.setAttribute('aria-expanded',String(full));
        const en=document.documentElement.lang==='en';
        expand.textContent = full ? (en?'Show fewer ↑':'收起列表 ↑') : (en?'Show all '+n+' ↓':'展开全部 '+n+' 项 ↓');
      }
      expand.addEventListener('click',() => {
        open = !open;
        update();
        if(open) {
          const child = list.children[limit];
          if(child){child.tabIndex=-1; child.focus({preventScroll:true}); child.scrollIntoView({block:'start'});}
        } else {list.scrollIntoView({block:'start'});}
      });
      new MutationObserver(update).observe(list,{childList:true});
      section.addEventListener('input',update);
      section.addEventListener('change',update);
      section.addEventListener('click',e => {if(e.target!==expand)queueMicrotask(update);});
      document.querySelector('[data-language]').addEventListener('click',update);
      update();
    }
  };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup);
  else {window.addEventListener('DOMContentLoaded',setup,{once:true});}
})();

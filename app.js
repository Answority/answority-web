'use strict';
const menu=document.querySelector('.menu'),nav=document.querySelector('#navigation');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}));
document.querySelectorAll('[data-answer]').forEach(button=>button.addEventListener('click',()=>{const after=button.dataset.answer==='after';document.querySelectorAll('[data-answer]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});const detail=document.querySelector('#answer-detail');detail.textContent=after?'Its approved company facts specify weekday support hours and the Denver metro service area.':'Its support hours and service coverage aren’t clear from the available information.';detail.classList.toggle('reviewed',after);const status=document.querySelector('#answer-status');status.textContent=after?'2 facts clarified in this example':'2 facts need attention';status.className='status '+(after?'green':'orange');document.querySelector('#fact-title').textContent=after?'Reviewed facts. Ready for the next step.':'Your facts. One reliable source.';document.querySelector('#fact-description').textContent=after?'Illustration only. Actual AI answers may differ.':'Review support hours and service coverage.'}));
const workflow={observe:{label:'ANSWER EVIDENCE',title:'A mention is only the beginning.',text:'Look at what buyers actually hear about your business. Review the supporting sources and pinpoint incomplete or inaccurate facts.',rows:[['Sample answer accuracy','31 of 40 claims'],['Missing detail','Support coverage'],['Next step','Review the evidence']],link:'answers',cta:'Explore sample answers'},correct:{label:'COMPANY FACTS',title:'Make the source of truth explicit.',text:'Keep approved services, locations and policies together. Trace each fact to its source and see which pages depend on it.',rows:[['Fact','Support hours'],['Review state','Owner approval required'],['Dependency','Service information page']],link:'facts',cta:'Review the sample fact base'},publish:{label:'APPROVED IMPROVEMENTS',title:'Every change has a reason.',text:'Review a draft, check its approved facts and resolve access issues before a simulated publish. Keep the owner in control.',rows:[['Proposed change','Clarify service coverage'],['Approval','Required before publishing'],['This preview','No external changes']],link:'plan',cta:'Explore the work plan'},measure:{label:'ENQUIRY EVIDENCE',title:'Know what the data can tell you.',text:'See activity and outcomes side by side. Distinguish an AI referral, a buyer’s own report and an unknown source without overstating attribution.',rows:[['Sample qualified enquiries','11'],['Source evidence','Reported / referred / unknown'],['Causal impact','Not established']],link:'enquiries',cta:'Explore enquiry evidence'}};
const tabs=[...document.querySelectorAll('[data-step]')];
function selectStep(tab){tabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1});const d=workflow[tab.dataset.step],panel=document.querySelector('#workflow-panel');panel.setAttribute('aria-labelledby',tab.id);panel.innerHTML=`<div class="panel-top"><span>${d.label}</span><span>FICTIONAL WORKSPACE</span></div><h3>${d.title}</h3><p>${d.text}</p>${d.rows.map(([a,b])=>`<div class="evidence-row"><span>${a}</span><strong>${b}</strong></div>`).join('')}<a href="mailto:hello@answority.com?subject=Answority%20demo%20enquiry">Ask about this workflow ↗</a>`}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectStep(tab));tab.addEventListener('keydown',e=>{let n;if(e.key==='ArrowDown')n=(i+1)%tabs.length;if(e.key==='ArrowUp')n=(i+tabs.length-1)%tabs.length;if(e.key==='Home')n=0;if(e.key==='End')n=tabs.length-1;if(n!==undefined){e.preventDefault();selectStep(tabs[n]);tabs[n].focus()}})});selectStep(tabs[0]);
const dialog=document.querySelector('#preview-dialog'),content=document.querySelector('#dialog-content');
document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
document.querySelectorAll('[data-audit]').forEach(b=>b.addEventListener('click',()=>{content.innerHTML='<h2 id="dialog-title">What an answer audit can reveal.</h2><p>Example audit · Northstar IT, a fictional managed IT business. These are sample findings, not a live scan.</p><div class="audit-row"><span>Answer accuracy</span><strong>31 / 40 claims correct</strong></div><div class="audit-row"><span>Fact to clarify</span><strong>Support coverage</strong></div><div class="audit-row"><span>Access review</span><strong>Check engine access</strong></div><div class="audit-row"><span>Recommended first step</span><strong>Review approved facts</strong></div><p>A presenter can walk through the diagnosis, supporting evidence and simulated review workflow in the separate prototype.</p><a class="button purple" href="mailto:hello@answority.com?subject=Answority%20demo%20enquiry">Request a guided demo ↗</a>';dialog.showModal()}));
document.querySelector('[data-privacy]').addEventListener('click',()=>{content.innerHTML='<h2 id="dialog-title">Privacy in this preview.</h2><p>This marketing page does not submit forms or run analytics. Contact links open your email app with hello@answority.com as the recipient. Nothing is sent automatically. If you send an email, your address and message are shared with that mailbox. The separate presenter-led prototype uses fictional data and browser-local demo state.</p><p>Typography is loaded from Google Fonts, which receives ordinary connection information such as your IP address. The hosting provider may also record standard web request information. There are no live AI, CRM or website integrations.</p><p>This explains the current preview only. A production privacy policy will be needed before launching accounts or collecting customer data.</p>';dialog.showModal()});

;(() => {
  const lab = document.getElementById('answer-lab');
  if (!lab || !('IntersectionObserver' in window) || !window.matchMedia) return;
  const questions = Array.from(lab.querySelectorAll('input[name="al-question"]'));
  const toggle = lab.querySelector('.al-auto-toggle');
  const indicator = lab.querySelector('.al-auto-indicator');
  if (questions.length !== 2 || !toggle || !indicator) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !motion.matches;
  let visible = false;
  let timer;

  function schedule() {
    clearTimeout(timer);
    if (!playing || motion.matches || !visible || document.hidden) return;
    timer = setTimeout(() => {
      if (!playing || motion.matches || !visible || document.hidden) return;
      const current = questions.findIndex(question => question.checked);
      questions[(current + 1) % questions.length].checked = true;
      schedule();
    }, 7000);
  }
  function render() {
    toggle.hidden = motion.matches;
    toggle.textContent = playing ? 'Pause auto-switch' : 'Resume auto-switch';
    indicator.textContent = motion.matches ? '' : playing ? 'AUTO-SWITCH ON' : 'AUTO-SWITCH OFF';
    schedule();
  }
  function stopForInteraction(event) {
    if (!toggle.contains(event.target) && playing) {
      playing = false;
      render();
    }
  }

  toggle.addEventListener('click', () => {
    playing = !playing && !motion.matches;
    render();
  });
  for (const event of ['pointerdown', 'focusin', 'change']) lab.addEventListener(event, stopForInteraction);
  new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.isIntersecting);
    schedule();
  }, {threshold:.25}).observe(lab.querySelector('.al-switch'));
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener?.('change', () => {
    if (motion.matches) playing = false;
    render();
  });
  render();
})();

;(() => {
  const form = document.getElementById('check-form');
  const site = document.getElementById('check-site');
  const question = document.getElementById('check-question');
  if (!form || !site || !question) return;
  site.addEventListener('input', () => site.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    let company;
    try {
      const typed = site.value.trim();
      const value = /^[a-z][a-z0-9+.-]*:/i.test(typed) && !/^https?:/i.test(typed) ? '' :
        (/^https?:\/\//i.test(typed) ? typed : 'https://' + typed);
      const url = new URL(value);
      if (!['http:','https:'].includes(url.protocol) || !url.hostname.includes('.') || url.username || url.password) throw Error();
      company = url.origin;
    } catch {
      site.setCustomValidity('Enter a company website, such as yourcompany.com.');
      site.reportValidity();
      return;
    }
    const optional = question.value.trim().replace(/\s+/g, ' ').slice(0, 240);
    const subject = 'Website | One-question AI visibility check';
    const body = ['Hi Answority,','', 'I’d like a one-question AI visibility check.','', 'Company website: '+company, ...(optional ? ['Buyer question: '+optional] : []),'','Thanks!'].join('\n');
    window.location.href = 'mailto:hello@answority.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
  form.hidden = false;
})();

;(() => {
 const launcher = document.querySelector('.ask-launch');
 const dialog = document.getElementById('ask-answority');
 if (!launcher || !dialog || typeof dialog.showModal !== 'function') return;
 const answers = {
   purpose:['What does Answority do?', 'Answority helps you see what AI says when buyers ask who to trust or hire. Compare who gets recommended, check the cited sources, and spot what to improve.'],
   difference:['Why not just ask ChatGPT?', 'One answer is a useful starting point. Comparing answers across engines and repeat observations can show whether a recommendation holds up or changes.'],
   website:['How can I check my website?', 'Start with your website and one question a buyer might ask. Request a guided visibility check and we’ll follow up by email. This box doesn’t run a live scan.']
 };
 const picked = dialog.querySelector('.ask-picked');
 const reply = dialog.querySelector('.ask-reply');
 const replyWrap = dialog.querySelector('.ask-reply-wrap');
 launcher.addEventListener('click', event => {event.preventDefault(); if (!dialog.open) dialog.showModal();});
 dialog.querySelector('.ask-close').addEventListener('click', () => dialog.close());
 dialog.querySelectorAll('[data-ask]').forEach(button => button.addEventListener('click', () => {
    const x = answers[button.dataset.ask];
    if (!x) return;
    picked.textContent=x[0];reply.textContent=x[1];replyWrap.hidden=false;
 }));
 dialog.querySelector('.ask-next').addEventListener('click', () => dialog.close());
})();

;(() => {
 const launch = document.querySelector('.ask-launch');
 const panel = document.getElementById('ask-answority');
 const motion = window.matchMedia?.('(prefers-reduced-motion: no-preference)');
 if (!launch || !panel || !motion) return;
 let timer;
 let engaged = false;
 const settle = () => launch.classList.remove('ask-nudge');
 const clear = () => {
  if (timer !== undefined) window.clearInterval(timer);
  timer = undefined;
  settle();
 };
 const tick = () => {
  if (engaged || !motion.matches || document.hidden || panel.open ||
      launch.matches(':hover,:focus-within') ||
      document.activeElement?.matches?.('input,textarea,select,[contenteditable]')) return;
  launch.classList.add('ask-nudge');
 };
 const sync = () => {
  clear();
  if (!engaged && motion.matches && !document.hidden) timer = window.setInterval(tick,10000);
 };
 const stop = () => { engaged = true; clear(); };
 for (const event of ['pointerdown','click','focusin']) launch.addEventListener(event,stop);
 launch.addEventListener('pointerenter',settle);
 launch.addEventListener('animationend',settle);
 document.addEventListener('visibilitychange',sync);
 motion.addEventListener?.('change',sync);
 sync();
})()

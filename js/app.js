/* ============================================================
   计量经济学自学网站 —— 交互逻辑
   - 章节渲染
   - 练习答案展开
   - 自检清单勾选
   - 学习进度本机保存（localStorage）
   ============================================================ */

const STORAGE_KEY = 'econometrics_course_progress_v1';

const state = {
  current: null,          // 当前章节 id
  progress: loadProgress(), // { [chId]: { checks: {idx:true}, answers: {idx:true} } }
  filter: 'all'           // all | unread | done
};

const $ = (sel) => document.querySelector(sel);

/* ---------- 进度读写 ---------- */
function loadProgress(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  }catch(e){ return {}; }
}
function saveProgress(){
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress)); }
  catch(e){ /* 隐私模式下静默失败 */ }
}
function chProgress(id){
  return state.progress[id] || { checks:{}, answers:{} };
}
function chRatio(id){
  const ch = COURSE.chapters.find(c=>c.id===id);
  if(!ch) return 0;
  const p = chProgress(id);
  const total = ch.checklist.length;
  const done = ch.checklist.filter((_,i)=>p.checks[i]).length;
  return total ? done/total : 0;
}
function overallRatio(){
  const total = COURSE.chapters.reduce((s,c)=>s+c.checklist.length,0);
  const done = COURSE.chapters.reduce((s,c)=>{
    const p = chProgress(c.id);
    return s + c.checklist.filter((_,i)=>p.checks[i]).length;
  },0);
  return total ? done/total : 0;
}
function highestStarted(){
  let last = null;
  COURSE.chapters.forEach(c=>{
    const p = chProgress(c.id);
    if(Object.keys(p.checks).length || Object.keys(p.answers).length) last = c.id;
  });
  return last;
}

/* ---------- 工具 ---------- */
function toast(msg){
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(()=>el.classList.remove('show'), 1900);
}
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function fallbackCopy(text, done){
  const ta=document.createElement('textarea');
  ta.value=text; ta.style.position='fixed'; ta.style.opacity='0';
  document.body.appendChild(ta); ta.select();
  try{ document.execCommand('copy'); done(); }
  catch(e){ toast('复制失败，请手动选择代码'); }
  document.body.removeChild(ta);
}

/* ---------- 渲染：侧边栏 / 首页 ---------- */
function renderNav(){
  const nav = $('#chapterNav');
  nav.innerHTML = COURSE.chapters.map(c=>{
    const ratio = chRatio(c.id);
    const isDone = ratio >= .999;
    const started = ratio > 0;
    return `<div class="nav-item ${state.current===c.id?'active':''} ${isDone?'done':''} ${started?'started':''}" data-id="${c.id}">
      <span class="nav-num">${c.id}</span>
      <span class="nav-label">${esc(c.title)}</span>
      <span class="nav-mini-track"></span>
      <span class="nav-check">✓</span>
    </div>`;
  }).join('');
  nav.querySelectorAll('.nav-item').forEach(el=>{
    el.addEventListener('click',()=>openChapter(Number(el.dataset.id)));
  });
  $('#sidebarSub').textContent = `共 ${COURSE.chapters.length} 章`;
}

function renderHome(){
  const ratio = overallRatio();
  const totalItems = COURSE.chapters.reduce((s,c)=>s+c.checklist.length,0);
  const doneItems = COURSE.chapters.reduce((s,c)=>{
    const p = chProgress(c.id);
    return s + c.checklist.filter((_,i)=>p.checks[i]).length;
  },0);
  const totalEx = COURSE.chapters.reduce((s,c)=>s+c.exercises.length,0);
  const totalPQ = COURSE.chapters.reduce((s,c)=>s+c.practiceQuestions.length,0);
  const totalApp = COURSE.chapters.reduce((s,c)=>s+c.stataApplications.length,0);
  const doneCh = COURSE.chapters.filter(c=>chRatio(c.id)>=.999).length;

  $('#statsRow').innerHTML = `
    <div class="stat-card"><div class="stat-num">${COURSE.chapters.length}</div><div class="stat-label">章节总数</div></div>
    <div class="stat-card"><div class="stat-num">${totalEx}</div><div class="stat-label">知识点再理解</div></div>
    <div class="stat-card"><div class="stat-num">${totalPQ}</div><div class="stat-label">拓展练习</div></div>
    <div class="stat-card"><div class="stat-num">${totalApp}</div><div class="stat-label">Stata 理论应用</div></div>
    <div class="stat-card"><div class="stat-num">${Math.round(ratio*100)}%</div><div class="stat-label">已完成 ${doneItems} 项 · ${doneCh} 章通关</div></div>
  `;

  $('#chapterGrid').innerHTML = COURSE.chapters.map(c=>{
    const r = chRatio(c.id);
    return `<div class="ch-card ${r>=.999?'done':''}" data-id="${c.id}">
      <div class="ch-card-top">
        <div class="ch-icon">${c.icon}</div>
        <div class="ch-title">第${c.id}章　${esc(c.title)}</div>
      </div>
      <div class="ch-desc">${esc(c.desc)}</div>
      <div class="ch-tags">${c.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
      <div class="ch-progress">
        <div class="ch-progress-track"><div class="ch-progress-fill" style="width:${r*100}%"></div></div>
        <span class="ch-progress-text">${Math.round(r*100)}%</span>
      </div>
    </div>`;
  }).join('');
  $('#chapterGrid').querySelectorAll('.ch-card').forEach(el=>{
    el.addEventListener('click',()=>openChapter(Number(el.dataset.id)));
  });

  const last = highestStarted();
  const cont = $('#continueBtn');
  if(last){
    cont.classList.remove('idle');
    cont.onclick = ()=>openChapter(last);
  }else{
    cont.classList.add('idle');
    cont.onclick = ()=>{
      toast('还没有学习记录，先带你从第一章开始');
      openChapter(1);
    };
  }
}

/* ---------- 渲染：章节详情 ---------- */
function openChapter(id){
  const ch = COURSE.chapters.find(c=>c.id===id);
  if(!ch) return;
  state.current = id;
  $('#homeView').style.display='none';
  const view = $('#chapterView');
  view.style.display='block';

  const p = chProgress(id);
  const prev = COURSE.chapters[id-2];
  const next = COURSE.chapters[id];

  view.innerHTML = `
    <div class="crumb"><a data-go="home">课程首页</a><span>/</span><span>第${ch.id}章　${esc(ch.title)}</span></div>

    <div class="ch-header">
      <div class="course-line">西藏自治区一流课程《计量经济学》 · 配套教材《计量经济学基础理论与应用》（巩艳红、庞洪伟主编，西南交通大学出版社出版）</div>
      <div class="ch-header-top">
        <div class="ch-header-icon">${ch.icon}</div>
        <div style="flex:1;min-width:0">
          <h1>第${ch.id}章　${esc(ch.title)}</h1>
          <p class="ch-header-desc">${esc(ch.desc)}</p>
        </div>
      </div>
      <div class="ch-header-tags">${ch.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
      <div class="ch-header-meta">
        <a class="meta-link" href="${ch.sourceUrl}" target="_blank" rel="noopener">📄 原始课件（PDF）：${esc(ch.sourceTitle)} ↗</a>
        ${ch.practiceUrl ? `<a class="meta-link do" href="${ch.practiceUrl}" target="_blank" rel="noopener" download>📘 案例DO文档：${esc(ch.practiceTitle)}（点击下载）↓</a>` : ''}
      </div>
      <div class="goals-box">
        <h3>本章学习目标</h3>
        <ul class="goals-list">${ch.goals.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>
      </div>
    </div>

    <div class="chapter-toolbar">
      <span class="toolbar-label">本章进度</span>
      <span class="toolbar-progress" id="chProgressText"></span>
      <div class="toolbar-spacer"></div>
      <button class="toolbar-btn" data-act="expandAll">展开全部答案</button>
      <button class="toolbar-btn" data-act="collapseAll">收起全部答案</button>
      <button class="toolbar-btn" data-act="checkAll">全部标为已掌握</button>
      <button class="toolbar-btn" data-act="uncheckAll">取消勾选</button>
    </div>

    <div class="panel">
      <div class="panel-head"><h2>📖 知识点精讲</h2><span class="badge">共 ${ch.sections.length} 节 · 图文自学</span></div>
      <div class="panel-body">
        ${ch.sections.map(s=>`<div class="sec-item"><h3 class="sec-title">${esc(s.title)}</h3>${s.body}</div>`).join('')}
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h2>✎ 知识点再理解</h2><span class="badge">${ch.exercises.length} 题 · 点击展开答案</span></div>
      <div class="panel-body">
        ${ch.exercises.map((ex,i)=>`
          <div class="ex-item">
            <div class="ex-top">
              <div class="ex-num">${i+1}</div>
              <div class="ex-q">${ex.q}</div>
              <button class="ex-toggle" data-ex="${i}">${p.answers[i]?'收起答案':'查看答案'}</button>
            </div>
            <div class="ex-answer ${p.answers[i]?'open':''}" data-ans="${i}">${ex.a}</div>
          </div>`).join('')}
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h2>✏ 拓展练习</h2><span class="badge">${ch.practiceQuestions.length} 题 · 不给答案，可提供思路提示</span></div>
      <div class="panel-body">
        <div class="callout tip"><b>使用建议</b>　本板块按配套练习册中的拓展（补充）练习编排，不提供答案。卡住时点「查看提示」获取思路点拨，再独立完成；做完可回到"知识点再理解"和原始练习册核对。</div>
        ${ch.practiceQuestions.map((q,i)=>`
          <div class="pq-item">
            <div class="pq-num">${i+1}</div>
            <div class="pq-main">
              <div class="pq-q">${esc(q)}</div>
              <button class="pq-hint-btn" data-hint="${i}">查看提示</button>
              <div class="pq-hint" data-hintbody="${i}">
                <span class="pq-hint-label">思路提示</span>${esc(ch.practiceHints[i] || '')}
              </div>
            </div>
          </div>`).join('')}
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h2>▣ 理论应用</h2><span class="badge">${ch.stataApplications.length} 项 · Stata 操作设计</span></div>
      <div class="panel-body">
        <div class="callout tip"><b>说明</b>　把本章理论方法落到 Stata 实操。代码可在已安装 Stata 的环境中直接运行；点击代码块可复制。</div>
        ${ch.stataApplications.map((a,i)=>`
          <div class="app-item">
            <div class="app-head">
              <span class="app-num">应用 ${i+1}</span>
              <h3>${esc(a.title)}</h3>
              <button class="app-copy" data-copy="${i}">复制代码</button>
            </div>
            <p class="app-desc">${esc(a.desc)}</p>
            <pre class="app-code" data-code="${i}"><code>${esc(a.code)}</code></pre>
          </div>`).join('')}
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h2>✓ 自检清单</h2><span class="badge" id="checkBadge"></span></div>
      <div class="panel-body">
        ${ch.checklist.map((ck,i)=>`
          <div class="check-item ${p.checks[i]?'checked':''}" data-check="${i}">
            <div class="check-box">${p.checks[i]?'✓':''}</div>
            <div>${esc(ck)}</div>
          </div>`).join('')}
        <div class="callout tip" style="margin-top:16px"><b>小提示</b>　勾选后自动保存到本机浏览器，下次打开会保留。全部勾选即视为本章通关。</div>
      </div>
    </div>

    <div class="ch-bottom-nav">
      ${prev ? `<button class="ch-nav-btn" data-go="${prev.id}"><small>← 上一章</small><strong>第${prev.id}章　${esc(prev.title)}</strong></button>` : '<div></div>'}
      ${next ? `<button class="ch-nav-btn next" data-go="${next.id}"><small>下一章 →</small><strong>第${next.id}章　${esc(next.title)}</strong></button>` : `<button class="ch-nav-btn next" data-go="home"><small>已完成全部章节</small><strong>返回课程首页 →</strong></button>`}
    </div>

    <div class="page-foot">
      西藏自治区一流课程《计量经济学》配套教材《计量经济学基础理论与应用》（巩艳红、庞洪伟主编，西南交通大学出版社出版）辅助教学网站 · 知识点与练习依据课件及配套练习整理，使用前请核对原始资料。
    </div>
  `;

  bindChapterEvents(id);
  updateChapterUI(id);
  renderNav();
  updateTopProgress();
  window.scrollTo({top:0,behavior:'instant'});
  closeSidebar();
}

function bindChapterEvents(id){
  const view = $('#chapterView');

  view.querySelectorAll('[data-go]').forEach(el=>{
    el.addEventListener('click',()=>{
      const target = el.dataset.go;
      if(target==='home') goHome(); else openChapter(Number(target));
    });
  });

  view.querySelectorAll('.ex-toggle').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const i = btn.dataset.ex;
      const ans = view.querySelector(`[data-ans="${i}"]`);
      const p = chProgress(id);
      const willOpen = !ans.classList.contains('open');
      ans.classList.toggle('open', willOpen);
      btn.textContent = willOpen ? '收起答案' : '查看答案';
      p.answers[i] = willOpen;
      state.progress[id] = p;
      saveProgress();
    });
  });

  view.querySelectorAll('.check-item').forEach(el=>{
    el.addEventListener('click',()=>{
      const i = Number(el.dataset.check);
      const p = chProgress(id);
      p.checks[i] = !p.checks[i];
      state.progress[id] = p;
      saveProgress();
      el.classList.toggle('checked', !!p.checks[i]);
      el.querySelector('.check-box').textContent = p.checks[i] ? '✓' : '';
      updateChapterUI(id);
      renderNav();
      updateTopProgress();
    });
  });

  view.querySelectorAll('[data-hint]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const i = btn.dataset.hint;
      const body = view.querySelector(`[data-hintbody="${i}"]`);
      const willOpen = !body.classList.contains('open');
      body.classList.toggle('open', willOpen);
      btn.classList.toggle('open', willOpen);
      btn.textContent = willOpen ? '收起提示' : '查看提示';
    });
  });

  view.querySelectorAll('[data-copy]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const i = btn.dataset.copy;
      const codeEl = view.querySelector(`[data-code="${i}"] code`);
      const text = codeEl ? codeEl.textContent : '';
      const done = ()=>{ btn.textContent='已复制'; toast('代码已复制到剪贴板'); setTimeout(()=>btn.textContent='复制代码',1600); };
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(done).catch(()=>fallbackCopy(text,done));
      }else{ fallbackCopy(text,done); }
    });
  });

  view.querySelectorAll('[data-act]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const act = btn.dataset.act;
      const p = chProgress(id);
      const ch = COURSE.chapters.find(c=>c.id===id);
      if(act==='expandAll' || act==='collapseAll'){
        const open = act==='expandAll';
        view.querySelectorAll('.ex-answer').forEach(a=>a.classList.toggle('open',open));
        view.querySelectorAll('.ex-toggle').forEach(b=>{
          b.textContent = open ? '收起答案' : '查看答案';
        });
        ch.exercises.forEach((_,i)=>p.answers[i]=open);
      }else if(act==='checkAll' || act==='uncheckAll'){
        const checked = act==='checkAll';
        ch.checklist.forEach((_,i)=>p.checks[i]=checked);
        view.querySelectorAll('.check-item').forEach(el=>{
          el.classList.toggle('checked',checked);
          el.querySelector('.check-box').textContent = checked ? '✓' : '';
        });
      }
      state.progress[id]=p;
      saveProgress();
      updateChapterUI(id);
      renderNav();
      updateTopProgress();
      toast(act==='expandAll'?'已展开全部答案':act==='collapseAll'?'已收起全部答案':act==='checkAll'?'已全部标为掌握':'已取消勾选');
    });
  });
}

function updateChapterUI(id){
  const ch = COURSE.chapters.find(c=>c.id===id);
  const p = chProgress(id);
  const done = ch.checklist.filter((_,i)=>p.checks[i]).length;
  const total = ch.checklist.length;
  const ansDone = ch.exercises.filter((_,i)=>p.answers[i]).length;
  const txt = $('#chProgressText');
  if(txt) txt.innerHTML = `<b>${done}/${total}</b> 项已掌握 · 已看 ${ansDone}/${ch.exercises.length} 题答案`;
  const badge = $('#checkBadge');
  if(badge) badge.textContent = `${done} / ${total} 已勾选`;
}

function updateTopProgress(){
  const r = overallRatio();
  $('#topProgressFill').style.width = (r*100)+'%';
  $('#topProgressNum').textContent = Math.round(r*100)+'%';
}

function goHome(){
  state.current = null;
  $('#chapterView').style.display='none';
  $('#homeView').style.display='block';
  renderNav();
  renderHome();
  updateTopProgress();
  window.scrollTo({top:0,behavior:'instant'});
  closeSidebar();
}

/* ---------- 侧边栏（移动端） ---------- */
function closeSidebar(){
  $('#sidebar').classList.remove('open');
  $('#sidebarMask').classList.remove('show');
}
function initSidebar(){
  $('#menuToggle').addEventListener('click',()=>{
    $('#sidebar').classList.toggle('open');
    $('#sidebarMask').classList.toggle('show');
  });
  $('#sidebarMask').addEventListener('click',closeSidebar);
}

/* ---------- 初始化 ---------- */
function init(){
  // 检查数据是否加载
  if(typeof COURSE === 'undefined'){
    document.getElementById('main').innerHTML = '<div style="padding:40px;color:#c0392b">课程内容数据未能加载，请确认 js/data.js 文件存在。</div>';
    return;
  }
  $('#brandLink').addEventListener('click',(e)=>{e.preventDefault();goHome();});
  $('#startBtn').addEventListener('click',()=>openChapter(1));
  $('#resetBtn').addEventListener('click',()=>{
    if(confirm('确定要清除所有学习进度吗？此操作不可恢复。')){
      state.progress = {};
      saveProgress();
      toast('学习进度已清除');
      if(state.current) openChapter(state.current); else goHome();
    }
  });
  initSidebar();
  goHome();
}

document.addEventListener('DOMContentLoaded', init);

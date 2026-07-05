/* ============================================================
   BluePill Redesign — shell injector
   Persistent nav + topbar (with breadcrumbs) so every screen has a
   home and a "you are here". Every nav item resolves to a real page.
   Usage:  <div id="app"></div>
           BPShell.mount({active:'studies', crumbs:[{label:'My studies',href:'studies.html'},{label:'New study'}], page:'…'})
   ============================================================ */
window.BPShell = {
  // fail-safe icon: if data.js (window.UI) is stale/missing, degrade to no icon instead of blanking the whole app
  _ic(n,s){ try { return (window.UI && UI.ic) ? UI.ic(n,s) : ''; } catch(e){ return ''; } },
  DEST:{dashboard:'dashboard.html', explore:'explore.html', studies:'studies.html',
        credits:'account.html#usage', settings:'account.html', help:'help.html'},

  nav(active){
    const item = (key,label,ico)=>`<a class="nav-item ${active===key?'is-active':''}" href="${BPShell.DEST[key]||'#'}"><span class="ico">${ico}</span> ${label}</a>`;
    return `
    <aside class="nav">
      <a class="nav-brand" href="dashboard.html"><span class="dot"></span>bluepill</a>
      <div class="nav-cta"><a class="btn btn-primary btn-block btn-lg" href="build.html">${BPShell._ic('plus',16)} New study</a></div>
      <div class="nav-scroll">
        <div class="nav-group">
          ${item('dashboard','Dashboard',BPShell._ic('grid',18))}
          ${item('explore','Explore twins',BPShell._ic('users',18))}
          ${item('studies','My studies',BPShell._ic('folder',18))}
        </div>
        <div class="nav-group">
          <div class="nav-group-label">Account</div>
          ${item('credits','Credits &amp; usage',BPShell._ic('card',18))}
          ${item('settings','Settings',BPShell._ic('settings',18))}
          ${item('help','Help &amp; guides',BPShell._ic('help',18))}
        </div>
      </div>
      <div class="actwidget">
        <div class="top"><span class="micro">Getting started</span><span class="micro" style="color:var(--primary-hover)">40%</span></div>
        <div class="progress"><i style="width:40%"></i></div>
        <p class="hint" style="margin-top:8px">2 of 5 · run your first study</p>
      </div>
      <a class="upsell" href="pricing.html" style="display:block;text-decoration:none">
        <h4>Talk to a strategist</h4>
        <p>Custom twins from your real customers + unlimited studies.</p>
        <span class="btn btn-sm btn-block" style="background:#fff;color:var(--teal-700)">Book a demo →</span>
      </a>
      <a class="nav-foot between" href="account.html" style="text-decoration:none"><span class="hint">Mafruh · Saasfactor</span><span class="badge badge-teal">Free</span></a>
    </aside>`;
  },

  crumbHTML(crumbs){
    if(!crumbs||!crumbs.length) return `<div class="searchbox" onclick="location.href='studies.html'" style="cursor:pointer">${BPShell._ic('search',15)} Search studies, twins, categories…</div>`;
    return `<nav class="crumbs">`+crumbs.map((c,i)=>{
      const last = i===crumbs.length-1;
      const node = c.href&&!last ? `<a href="${c.href}">${c.label}</a>` : `<span class="${last?'cur':''}">${c.label}</span>`;
      return node + (last?'':`<span class="sep">›</span>`);
    }).join('')+`</nav>`;
  },

  topbar(crumbs){
    return `
    <div class="topbar">
      ${BPShell.crumbHTML(crumbs)}
      <span style="flex:1"></span>
      <a class="btn btn-secondary btn-sm" href="pricing.html">${BPShell._ic('calendar',15)} Book a demo</a>
      <a href="account.html" title="Account" style="width:32px;height:32px;border-radius:50%;background:var(--teal-100);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--teal-700);font-size:13px;text-decoration:none">MF</a>
    </div>`;
  },

  mount(opts){
    const el = document.getElementById('app');
    el.className='app';
    el.innerHTML = BPShell.nav(opts.active) + `<div>${BPShell.topbar(opts.crumbs)}${opts.page}</div>`;
  }
};

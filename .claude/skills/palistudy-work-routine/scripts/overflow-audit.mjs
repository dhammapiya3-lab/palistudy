// 두 앱 '화면 밖으로 넘치는 글' 검사 — primer 폴더에서 실행(playwright 필요)
// 쓰는 법: 두 앱 build 후 primer는 3023, suttalog는 3024로 vite preview를 띄우고
//   CHR=<chrome 경로> WHICH=primer|suttalog|all PIDS='lesson-00 lesson-01 …' MAX=40 WAIT=600 node overflow-audit.mjs
// 가장 큰 설정(매우 크게·빠알리 24px)과 폭 360px에서 과를 넘기며 넘침을 찾음. 출력 없으면 통과.
import { chromium } from 'playwright';
const b = await chromium.launch({executablePath: process.env.CHR});
const W = Number(process.env.W||360);
const out = [];
const check = async (p, tag) => { globalThis.N=(globalThis.N||0)+1;
  const r = await p.evaluate((W) => {
    const bad = [];
    const sw = document.documentElement.scrollWidth;
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el); if (cs.position==='fixed' || el.closest('.sr-only') || cs.clip!=='auto') continue;
      const t=[...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).join('');
      if (!t) continue;
      const r = el.getBoundingClientRect(); if (!r.width) continue;
      if (r.right > W + 1) bad.push('넘침:'+t.slice(0,30)+' r='+Math.round(r.right));
      else if (el.scrollWidth > el.clientWidth + 2 && cs.overflow!=='visible' && !['ellipsis'].includes(cs.textOverflow) && el.clientWidth>0) bad.push('잘림:'+t.slice(0,30));
    }
    return { sw, bad: [...new Set(bad)].slice(0,6) };
  }, W);
  if (r.sw > W + 1 || r.bad.length) out.push(`${tag} sw=${r.sw} ${r.bad.join(' | ')}`);
};
async function page(app) {
  const p = await b.newPage({ viewport:{width:W,height:780} });
  await p.goto(`http://localhost:${app==='primer'?3023:3024}/${app}/`);
  await p.evaluate(() => { localStorage.setItem('suttalog-onboarded','true'); localStorage.setItem('pali-primer-fontsize','xlarge'); localStorage.setItem('suttalog-uisize','xlarge'); localStorage.setItem('suttalog-fontsize','24'); localStorage.setItem('pwa-install-dismissed','1'); });
  return p;
}
async function walk(app, path, tag, max=70) {
  const p = await page(app);
  await p.goto(`http://localhost:${app==='primer'?3023:3024}/${app}${app==='primer'?'/#':''}${path}`); await p.waitForTimeout(1200);
  let last='';
  for (let i=0;i<max;i++) {
    await check(p, `${tag}#${i}`);
    const html = (await p.content()).length + (await p.url());
    const next = p.locator('button:visible').filter({ hasText: /^(다음|계속|확인|시작|건너뛰기|넘어가기|다음 →|확인하기)/ }).last();
    if (await next.count()) { await next.click({timeout:1000}).catch(()=>{}); }
    else {
      const opt = p.locator('main button:visible, [role=radio]:visible').first();
      if (await opt.count()) await opt.click({timeout:1000}).catch(()=>{}); else break;
    }
    await p.waitForTimeout(Number(process.env.WAIT||250));
    const now = (await p.content()).length + (await p.url());
    if (now===last && now===html) { break; }
    last = html;
  }
  await p.close();
}
const sut = ['namo','trisarana','pancasila','tisarana-guna','sn45-8','mangala','sn56-11','metta','sn22-59','ratana','mn10','sn35-28'];
const which = process.env.WHICH || 'all';
if (which!=='primer') {
  for (const pth of ['/','/map','/review','/library','/settings','/words']) await walk('suttalog', pth, 'S'+pth, 1);
  for (const s of sut) await walk('suttalog', '/learn/scripture/'+s, 'S:'+s, Number(process.env.MAX||60));
}
if (which!=='suttalog') {
  for (const pth of ['/','/courses','/review','/library','/settings','/tables']) await walk('primer', pth, 'P'+pth, 1);
  for (const id of process.env.PIDS.split(' ')) await walk('primer', '/learn/'+id, 'P:'+id, Number(process.env.MAX||60));
}
console.log('checks', globalThis.N||0); console.log(out.join('\n'));
await b.close();

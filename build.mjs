import {mkdir, writeFile, copyFile} from 'node:fs/promises';
import {chapters, sources, parts, exhibits, research, materials, glossary} from './src/content.mjs';

const root = new URL('./preview/', import.meta.url);
const out = path => new URL(path, root);
await mkdir(out('assets/'), {recursive:true});
for (const name of ['style.css','interactions.js','sun.jpg']) await copyFile(new URL('./src/'+name,import.meta.url),out('assets/'+name));
await copyFile(new URL('./src/assets/power-plant-concept.jpg',import.meta.url),out('assets/power-plant-concept.jpg'));

const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const nav = [['power','発電のしくみ'],['safety','原子力発電とのちがい'],['challenges','技術課題'],['world','研究事例'],['explore','体験展示']];
const review = '科学・教育監修および公開承認前';
const index = [];
let base = './';
const href = path => base + (path ? path+'/' : 'index.html');
const a = (path,label,kind='') => `<a href="${href(path)}"${kind ? ' class="'+kind+'"' : ''}>${escape(label)}</a>`;
const cite = id => {
  if (!sources[id]) throw new Error('不明な出典: '+id);
  return `<a class="citation" href="${href('library')}#${id}">${escape(sources[id][0])}</a>`;
};
const cards = (rows,variant='') => `<ul class="list${variant ? ' '+variant : ''}">${rows.map(([path,title,desc])=>`<li><h2>${a(path,title)}</h2><p>${escape(desc)}</p></li>`).join('')}</ul>`;
const intro = (label,title,description) => `<header class="heading"><p class="eyebrow">${escape(label)}</p><h1>${escape(title)}</h1><p class="lede">${escape(description)}</p></header>`;
const note = text => `<p class="note">${escape(text)}</p>`;
const button = (path,label) => a(path,label,'button');
const render = async (path,title,description,body,indexPage=true) => {
  base = path ? '../'.repeat(path.split('/').length) : './';
  if (indexPage) index.push({path,title,description});
  const activeNav = id => path===id || path.startsWith(id+'/') || (id==='power'&&path==='learn/power') || (id==='challenges'&&path==='learn/challenge');
  const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="description" content="${escape(description)}"><title>${escape(title)}｜FUSION LAB.</title><link rel="stylesheet" href="${base}assets/style.css"><script src="${base}assets/interactions.js" defer></script></head><body data-base="${base}"><a class="skip" href="#main">本文へ</a><div class="review">初期リリース候補 · ${review}</div><header class="mast"><div class="shell mast-inner">${a('','FUSION LAB.','brand')}<nav aria-label="メインメニュー">${nav.map(([id,label])=>`<a href="${href(id)}"${activeNav(id)?' aria-current="page"':''}>${label}</a>`).join('')}${a('search','検索','nav-search')}</nav></div></header><main id="main">${path ? `<div class="shell">${body()}</div>` : body()}</main><footer><div class="shell footer-inner"><div class="footer-brand">${a('','FUSION LAB.','brand')}</div><div class="footer-groups"><section><h2>しくみと現在</h2><div class="footer-links">${[['power','発電のしくみ'],['safety','原子力発電とのちがい'],['challenges','技術課題'],['world','研究プロジェクト'],['approaches','方式の比較'],['learn','原理をくわしく学ぶ'],['explore','体験展示'],['technology','装置と工学']].map(([p,l])=>a(p,l)).join('')}</div></section><section><h2>資料と運営情報</h2><div class="footer-links">${[['news','研究成果'],['materials','教材'],['library','出典一覧'],['glossary','用語集'],['about','このサイトについて'],['editorial-policy','編集方針'],['corrections','訂正履歴'],['terms','利用条件'],['privacy','プライバシー']].map(([p,l])=>a(p,l)).join('')}</div></section></div><p class="footer-note">初期リリース候補 · ${review}</p></div></footer></body></html>`;
  const dir = path ? out(path+'/') : root;
  await mkdir(dir,{recursive:true});
  await writeFile(new URL('index.html',dir),html);
};
const levelNames=['入門','発展','専門'];
const chapterRows=chapters.map(c=>['learn/'+c.id,c.title,c.lead]);
const exhibitRows=exhibits.map(([id,t,d])=>['explore/'+id,t,d]);
const newsRows=research.map(([id,t,date])=>['news/'+id,t,date]);
const materialRows=materials.map(([id,t,d])=>['materials/'+id,t,d]);

await render('','フュージョンエネルギー発電を知る','発電のしくみ、原子力発電とのちがい、発電所をつくるための課題や国内外の研究を紹介します。',()=>`
<section class="hero hero-power"><div class="shell hero-inner"><div><p class="eyebrow">フュージョンエネルギーを知ろう</p><h1>地上で電気を<br>つくれるの？</h1><p class="lede">太陽で生まれるエネルギーを、地上で電気にするには何が必要？しくみや世界の研究、まだ確かめることを図と短い説明で見ていこう。</p><div class="actions">${button('power','発電のしくみを見る')}${a('safety','原子力発電とのちがいを読む','secondary')}</div><p class="hero-status">今は研究中。発電所から電気を送る実験は、これからです。</p></div><figure class="hero-figure hero-art"><img src="${base}assets/power-plant-concept.jpg" alt="将来の発電施設を想定した、プラズマ装置、熱を運ぶ設備、発電機の概念図"><figcaption>生成AIで作成した将来の発電施設のイメージです。実際にある施設や、決まった設計図ではありません。</figcaption></figure></div></section>
<section class="shell home-intro home-question"><div><p class="eyebrow">まず知りたいこと</p><h2>原子力発電と同じなの？</h2></div><div><p>どちらも原子の中心で起こる反応を使いますが、反応のしかたはちがいます。フュージョンエネルギーでは水素のなかまが結びつき、原子力発電ではウランなど重い原子の中心が分かれます。</p><p>${cite('nrccompare')} · ${cite('qst')}</p><p class="note">「フュージョンエネルギーだから危険がない」とは言い切れません。三重水素の管理、中性子で材料が放射線を出すようになること、熱や保守など、発電所として検証すべき課題があります。</p></div></section>
<section class="shell home-section home-flow"><div class="section-head"><div><p class="eyebrow">発電までの道のり</p><h2>熱をつくり、電気に変える。</h2></div><p>水素のなかまを使い、磁石で高温のガスを保つ方法を例に、発電までの流れを見てみましょう。</p></div>${powerFlowModel()}<p class="note">これは将来の発電所を考えるための図です。研究施設が発電所として電気を送っているわけではありません。${cite('fusion')} · ${cite('fuel')}</p><p>${button('power','発電のしくみを詳しく見る')}</p></section>
<section class="wash home-safety"><div class="shell exhibit-block"><div class="section-head"><div><p class="eyebrow">気になることを確かめる</p><h2>反応のちがいと、残る課題。</h2></div><p>しくみのちがいと、発電所に向けて調べている安全上の課題を見てみましょう。</p></div><div class="safety-points"><article><h3>連鎖反応</h3><p>原子力発電では、中性子が次の反応を起こす連鎖反応を使います。フュージョンエネルギーでは同じ仕組みではなく、反応条件を保てなくなると反応が続きません。</p></article><article><h3>放射線と装置</h3><p>反応で生まれる中性子が、装置の材料に放射線を出させることがあります。材料の選択、交換、廃棄の方法は研究課題です。</p></article><article><h3>燃料の管理</h3><p>三重水素は放射線を出す水素です。安全に保ち、量を調べ、回収して再び使う方法が必要です。</p></article></div><p class="safety-link">${cite('nrc')} · ${cite('jpo')}</p><p>${a('safety','しくみと安全の説明を読む','button')}</p></div></section>
<section class="shell home-section home-challenges"><div class="section-head"><div><p class="eyebrow">発電所にするための技術課題</p><h2>反応を起こすだけでは、電気は届かない。</h2></div><p>実験での反応と、発電所として安定して電力を送ることの間には、工学上の段階があります。</p></div><div class="challenge-list"><article><span>熱を連続して取り出す</span><p>中性子のエネルギーを受け止めるブランケットと、熱を運ぶ冷却系が必要です。</p></article><article><span>燃料を循環させる</span><p>三重水素を使う方式では、燃料の回収と、リチウムから燃料を生み出す技術の検証が要ります。</p></article><article><span>機器を守り、交換する</span><p>中性子や高熱に耐える材料、計測、遠隔保守を一体で設計しなければなりません。</p></article><article><span>施設全体の電力を確かめる</span><p>加熱や磁石、冷却、ポンプなどの施設で使う電気を含め、送電できる電力を確かめる必要があります。</p></article></div><p class="source-line">技術課題の全体像：${cite('jpo')} · ${cite('mext')}</p><p>${button('challenges','技術課題を詳しく見る')}</p></section>
<section class="world-feature"><div class="shell"><div class="section-head"><div><p class="eyebrow">国内外の研究事例</p><h2>研究装置は、発電所と何が違う？</h2></div><p>研究装置が何を確かめているか、発電所と比べてみましょう。</p></div><div class="case-grid"><article><p class="case-label">国際共同・磁場閉じ込め</p><h3>${a('world/iter','ITER｜フランス')}</h3><p>高温のプラズマと装置の技術を調べる研究施設です。発電はしていません。</p>${cite('iter')}</article><article><p class="case-label">日本・磁場閉じ込め</p><h3>${a('world/jt60sa','JT-60SA｜日本')}</h3><p>高温のプラズマを保つ実験を行う大型装置です。発電所ではありません。</p>${cite('qst')}</article><article><p class="case-label">米国・レーザー方式</p><h3>${a('world/nif','NIF｜米国')}</h3><p>レーザーを標的に集める慣性閉じ込め実験施設。燃料で生まれたエネルギーと、施設全体が使う電気は別に比べます。</p>${cite('nif')}</article></div><p>${button('world','研究プロジェクトを見る')}</p></div></section>
<section class="shell closing-grid home-next"><section><p class="eyebrow">理解を深める</p><h2>自分で条件を変えてみる。</h2><p>磁場を変えたときの粒子の軌道や、反応の前後をインタラクティブ展示で比べられます。</p>${button('explore','体験展示を開く')}</section><section><p class="eyebrow">根拠を確かめる</p><h2>数字の境界と出典を読む。</h2><p>何を測った成果か、発電所に必要な条件は何か。研究機関の資料と編集方針を公開しています。</p><div class="actions">${a('news','研究成果')}${a('library','出典一覧')}${a('editorial-policy','編集方針')}</div></section></section>`);

await render('power','フュージョン発電のしくみ','フュージョンエネルギー反応から熱、発電、送電までの構想を段階ごとに紹介します。',()=>intro('フュージョン発電','熱を電気に変える4つの段階','発電所として考えられているD–T磁石で高温のガスを保つ方法を例に、エネルギーの受け渡しを見ていきます。')+`<p class="status-banner"><strong>現在地：</strong>発電所全体で電気をつくり、外へ送る実験はまだ行われていません。以下は将来の発電所のしくみを説明する図です。</p>${powerFlowModel()}<section class="prose power-explainer"><h2>研究装置と発電所は同じではない</h2><p>ITERやJT-60SAなどの研究装置は、プラズマや装置技術を検証するための施設です。フュージョンエネルギーの熱を発電設備につないで、施設で使う電気を差し引いた電力を送る発電所とは、検証する範囲が異なります。</p><p>${cite('iter')} · ${cite('qst')}</p><h2>熱を電気に変える部分</h2><p>発電の構想では、ブランケットなどで受け取った熱を冷却系で運び、熱機関と発電機を動かします。冷却材、材料、熱の取り出し方を含む統合試験が必要です。</p><p>${cite('fuel')} · ${cite('jpo')}</p><h2>燃料を回す部分</h2><p>重水素と三重水素（水素のなかま）を使う方式では、反応で消費した三重水素を補う方法も課題です。リチウムを含むブランケットでの生成、回収、計測、漏えい防止を、発電システムと一緒に確かめる必要があります。</p><p>${cite('nrc')}</p></section><p>${button('challenges','技術課題を確認する')} ${a('world','研究プロジェクトの例を見る')}</p>`);

await render('safety','しくみと安全｜原子力発電とのちがい','フュージョンエネルギー発電と原子力発電のしくみのちがいと、フュージョン発電で検証が必要なリスクを説明します。',()=>intro('不安や疑問に答える','反応のしくみは、どうちがう？','どちらも原子の中心に関わる反応ですが、燃料、反応の続き方、管理する論点は同じではありません。')+`<div class="compare-columns"><article><p class="eyebrow">フュージョン発電の構想</p><h2>水素のなかまが結びつく</h2><dl><dt>燃料の例</dt><dd>水素の同位体である重水素と三重水素（水素のなかま）</dd><dt>反応の続き方</dt><dd>とても高い温度などが必要です。原子力発電のように、次々と反応を続けるしくみではありません。</dd><dt>検証が必要なこと</dt><dd>中性子の影響、三重水素という燃料の管理、装置の点検など。</dd></dl><p>${cite('nrccompare')}</p></article><article><p class="eyebrow">現在の原子力発電</p><h2>重い原子の中心が分かれる</h2><dl><dt>燃料の例</dt><dd>ウランなどの重い原子</dd><dt>反応の続き方</dt><dd>原子の中心が分かれるときに生まれる中性子を使い、反応を調整して熱をつくります。</dd><dt>検証・管理すること</dt><dd>運転・停止、使用済み燃料、放射線管理など。具体的な対策は炉の設計と規制に基づく。</dd></dl><p>${cite('nrccompare')}</p></article></div><p class="note">反応原理が異なることは、フュージョン発電の安全を自動的に保証するものではありません。研究の段階から燃料や材料、放射線、点検、廃棄物の扱いを確かめ、施設ごとの安全設計と規制が必要です。</p><section class="home-section safety-detail"><h2>心配ごとを、要素ごとに見る</h2><div class="safety-points"><article><h3>反応の停止</h3><p>反応に必要な高温などの条件がくずれると、反応は続きません。一方、停止操作、残留熱、施設内の他のエネルギーや物質の管理は別に考える必要があります。</p><p>${cite('nrc')}</p></article><article><h3>中性子と機器</h3><p>反応で生まれる中性子は装置に影響し、材料が放射線を出すようになることがあります。材料選定、交換、再利用または廃棄の方法を確かめます。</p><p>${cite('jpo')}</p></article><article><h3>三重水素</h3><p>三重水素は放射線を出す水素です。燃料の閉じ込め、漏えい検知、回収、在庫管理を一体で設計する必要があります。</p><p>${cite('nrc')}</p></article></div></section><section class="prose"><h2>安全のために、何を確かめる？</h2><p>事故を防ぐしくみ、放射線を防ぐ方法、燃料や部品の管理、使い終わった材料の扱いを一つずつ確かめる必要があります。発電所の設計や運転の記録は、これから積み重ねる段階です。</p><p>${cite('nrc')} · ${cite('mext')}</p></section><p>${button('library','出典一覧を確認する')}</p>`);

await render('challenges','フュージョン発電の技術課題','発電所をつくるために、熱、燃料、材料、点検、電気の使い方について確かめることを紹介します。',()=>intro('発電所づくりの課題','反応の先に、確かめることがある。','実験で反応を起こすことと、発電所を動かして電気を送ることの間には、いくつもの技術があります。')+`<div class="challenge-deep"><article><p class="eyebrow">熱を取り出す</p><h2>熱を受け止めて運ぶ</h2><p>装置を囲む「ブランケット」で熱を受け止めます。熱を取り出し、冷やして運ぶしくみを長く使えるか確かめます。</p></p><p>${cite('jpo')} · ${cite('mext')}</p></article><article><p class="eyebrow">燃料を循環させる</p><h2>三重水素をつくり、集める</h2><p>三重水素を装置の中でつくり、集めて、再び使えるかを調べます。外にもれないようにする方法も大切です。</p></p><p>${cite('nrc')} · ${cite('fuel')}</p></article><article><p class="eyebrow">機器を長く使う</p><h2>材料と点検の方法</h2><p>熱や中性子にさらされる部品をどれくらい使えるか調べます。人が近づきにくい場所の点検や交換を、機械でできるかも課題です。</p></p><p>${cite('jpo')} · ${cite('iter')}</p></article><article><p class="eyebrow">電力を届ける</p><h2>使う電気と送る電気</h2><p>磁石や冷却の設備を動かすために電気を使います。使った分を引いて、外へ送れる電気がどれだけあるか確かめます。</p></p><p>${cite('faq')} · ${cite('jpo')}</p></article><article><p class="eyebrow">施設を安全に運転する</p><h2>安全に動かす方法</h2><p>装置の状態を見守り、燃料や放射線を管理する方法を整えます。発電所をつくる前に、安全のルールも検討します。</p></p><p>${cite('mext')} · ${cite('nrc')}</p></article></div><aside class="status-banner"><strong>研究の結果を見るとき：</strong>実験で分かったこと、部品で確かめたこと、将来の計画、発電所で電気を送った実績を分けて確認しましょう。</aside><p>${button('world','研究事例を見る')} ${a('news','研究成果と測定範囲を確認する')}</p>`);

await render('learn','学ぶ','7つの問いから始める。',()=>intro('学習チャプター','学ぶ','気になる問いから始め、気になる問いから始めて、少しずつ学べる。')+cards(chapterRows,'learning-path'));
function chapterFigure(c) {
  if(c.id==='sun') return `<figure class="diagram sun-compare"><fieldset><legend>太陽のどこを見る？</legend><input type="radio" name="sun" id="surface" checked><label for="surface">表面</label><input type="radio" name="sun" id="core"><label for="core">中心</label><svg viewBox="0 0 440 215" role="img" aria-label="太陽の表面と中心を示す模式図"><circle cx="220" cy="107" r="87" fill="#f8a35f" stroke="#7d392a" stroke-width="3"/><circle class="solar-core" cx="220" cy="107" r="34" fill="#ffe28a" stroke="#7d392a" stroke-width="3"/></svg><p class="surface-copy">表面付近から光が宇宙へ出ていく。</p><p class="core-copy">太陽の中心でフュージョンエネルギーが生まれる。</p></fieldset><figcaption>太陽の模式図 · 縮尺と色は説明用</figcaption></figure>`;
  const flows={energy:['エネルギー源','発電','電気を使う'],plasma:['加熱','電離した粒子','磁場で軌道が変わる'],machine:['磁場で保つ','または','短時間で圧縮する'],power:['燃料が結びつく反応','熱を取り出す','発電・送電'],challenge:['反応の実証','装置の工学実証','発電所の実証'],future:['要件を決める','設計する','条件を検証する']};
  return `<figure class="diagram"><ol class="flow">${flows[c.id].map(x=>`<li>${x}</li>`).join('')}</ol><figcaption>章の要点を示す概念図</figcaption></figure>`;
}
for(const [i,c] of chapters.entries()) await render('learn/'+c.id,c.title,c.lead,()=>`
${intro('学習チャプター '+(i+1)+' / 7',c.title,c.lead)}
<div class="reading-layout"><article class="prose">
<p class="eyebrow">考えてみよう</p><p>${escape(c.question)}</p>
${chapterFigure(c)}
${c.levels.map(([h,t,s],n)=>n===0?`<section class="level"><p class="eyebrow">入門</p><h2>${escape(h)}</h2><p>${escape(t)}</p><p>${cite(s)}</p></section>`:`<details class="level"><summary>${levelNames[n]} · ${escape(h)}</summary><p>${escape(t)}</p><p>${cite(s)}</p></details>`).join('')}
<details class="level"><summary>答えと考え方を読む</summary><p>${escape(c.answer)}</p></details>
<p class="note">${review}</p></article><aside class="rail"><h2>やってみよう</h2><p>${a('explore/'+c.exhibit,'関連展示を試す')}</p><p>${a('materials/'+c.material,'ワークシートを開く')}</p></aside></div>
<nav class="pager" aria-label="章の移動">${i ? a('learn/'+chapters[i-1].id,'前の章：'+chapters[i-1].title) : a('learn','全章の目次')}${i+1<chapters.length ? a('learn/'+chapters[i+1].id,'次の章：'+chapters[i+1].title) : a('learn','全章の目次')}</nav>`);

function powerFlowModel() {
 const steps=[
  ['reaction','燃料が結びついて熱を生む','重水素と三重水素（水素のなかま）が反応し、ヘリウムの原子の中心と中性子が生まれます。ヘリウムの原子の中心はプラズマを加熱し、中性子は装置の外側へエネルギーを運びます。','反応のしくみ'],
  ['blanket','熱を受け取り、燃料を補う','ブランケットで中性子のエネルギーを熱に変えます。プラズマから伝わる熱も含めて回収する構想です。リチウムを使って三重水素を生み出し、回収する仕組みも研究課題です。','研究中の工学要素'],
  ['cooling','熱を発電設備へ運ぶ','冷却材や熱交換器で熱を運ぶ構想です。温度、材料、冷却材の選択などは発電システム全体で検証が必要です。','発電システムの構想'],
  ['electricity','発電し、送電する','熱で蒸気などをつくりタービンと発電機を動かす方式が検討されています。加熱・磁石・冷却などの施設で使う電気を差し引いた電力の実証はこれからです。','将来の発電所構想'],
 ];
 return `<div class="power-flow" data-power-flow><ol class="power-step-nav" aria-label="発電の段階">${steps.map(([id,title],i)=>`<li><button type="button" data-power-step="${id}" aria-pressed="${i===0}">${title}</button></li>`).join('')}</ol><div class="power-step-panel" aria-live="polite">${steps.map(([id,title,text,label],i)=>`<section data-power-detail="${id}"${i?' hidden':''}><p class="case-label">${label}</p><h3>${title}</h3><p>${text}</p></section>`).join('')}</div></div>`;
}
function rangeModel(type) {
 const magnetic=type==='magnet';
 const label=magnetic?'磁場の強さ（基準に対する倍率）':'温度（絶対温度の倍率）';
 return `<div class="model" data-model="${type}"><figure>${magnetic ? '<svg viewBox="0 0 420 255" role="img" aria-label="磁場に垂直な面で見た円軌道"><circle cx="210" cy="127" r="104" class="reference"/><circle cx="210" cy="127" r="52" class="trace"/><circle cx="262" cy="127" r="7" class="particle"/></svg>' : '<svg viewBox="0 0 420 255" role="img" aria-label="代表的な速さの相対値を棒の長さで表す図"><rect x="64" y="62" width="81" height="39" class="baseline"/><rect class="speed-bar" x="64" y="133" width="162" height="39"/><text x="64" y="51">基準の速さ</text><text x="64" y="122">選択時の速さ</text></svg>'}<figcaption>${magnetic?'破線は磁場1倍の軌道。':'棒の長さは基準に対する速さの比。'}</figcaption></figure><div><label for="model-range">${label}</label><input id="model-range" type="range" min="1" max="${magnetic?4:9}" step="${magnetic?.25:1}" value="${magnetic?2:4}"><output for="model-range">${magnetic?'磁場 2 倍 ／ 半径 50%':'温度 4 倍 ／ 速さ 2 倍'}</output><button class="secondary" type="button" data-reset>初期値に戻す</button></div></div>`;
}
function partsModel(){
 return `<div class="model parts-model" data-model="parts"><figure><svg viewBox="0 0 460 280" role="img" aria-label="ドーナツ型の装置を簡略化した模式図"><ellipse cx="230" cy="140" rx="166" ry="102" class="component" data-shape="magnet" stroke-dasharray="6 6"/><ellipse cx="230" cy="139" rx="139" ry="79" class="component" data-shape="vessel"/><ellipse cx="230" cy="139" rx="117" ry="61" class="component" data-shape="blanket"/><ellipse cx="230" cy="139" rx="93" ry="40" class="component selected" data-shape="plasma"/><path d="M180 217h100" class="component" data-shape="divertor"/><path d="M372 140h63v82h-28" class="component" data-shape="cooling"/><path d="M312 60l22-25h56" class="component" data-shape="sensors"/><path d="M109 198l-36 34h-37" class="component" data-shape="maintenance"/></svg><figcaption>位置関係を概念化した模式図 · 実機の断面・縮尺とは異なる</figcaption></figure><div><div class="part-options">${parts.map(([id,t],i)=>`<button type="button" data-part="${id}" aria-pressed="${i===0}">${t}</button>`).join('')}</div><div aria-live="polite">${parts.map(([id,t,d,s],i)=>`<div data-description="${id}"${i?' hidden':''}><h3>${t}</h3><p>${d}</p><p>${cite(s)}</p></div>`).join('')}</div></div></div>`;
}
const reaction = () => `<figure class="diagram reaction"><fieldset><legend>反応の前後を選ぶ</legend><input type="radio" id="before" name="reaction" checked><label for="before">反応前</label><input type="radio" id="after" name="reaction"><label for="after">反応後</label><div class="before equation"><span>重水素<br>D</span>＋<span>三重水素<br>T</span></div><div class="after equation"><span>ヘリウムの原子の中心<br>⁴He</span>＋<span>中性子<br>n</span></div></fieldset><figcaption>反応前後の粒子を比べる模式図 · 粒子の大きさや間隔は説明用</figcaption></figure>`;
const models={reaction,temperature:()=>rangeModel('temperature'),magnet:()=>rangeModel('magnet'),parts:partsModel};
const assumptions={
 reaction:'D–T反応の入出力を比べる模式表示。確率、実験条件、エネルギーの時間変化は扱いません。陽子2個と中性子3個は反応前後で合計が一致します。',
 temperature:'同じ質量の粒子が熱平衡にある理想化モデル。平均二乗速さの平方根は絶対温度の平方根に比例します。温度4倍で速さ2倍。個々の粒子の分布や衝突は表示しません。',
 magnet:'一定の速度で一様磁場に垂直に運動する非相対論的な単一荷電粒子。r = mv⊥/(|q|B)。電場、衝突、装置内の磁場の変化を省略し、プラズマ全体の閉じ込め性能は予測しません。',
 parts:'模式図の線を選び、機器の役割を調べます。発電炉の構想と研究装置では機器の目的や配置が異なります。',
};
await render('explore','体験する','4つの操作展示。',()=>intro('インタラクティブ展示','体験する','一つの条件を変え、何が変わるか説明してみよう。')+cards(exhibitRows));
for(const [id,t,d,s] of exhibits) await render('explore/'+id,t,d,()=>intro('インタラクティブ展示',t,d)+models[id]()+`<section class="prose model-note"><h2>モデルと前提</h2><p>${assumptions[id]}</p><p>${cite(s)}</p></section><div class="actions">${a('explore','展示一覧に戻る')}${button('materials/'+({reaction:'sun',temperature:'magnet',magnet:'magnet',parts:'future'}[id]),'ワークシートを開く')}</div>`);
await render('technology','技術図鑑','8つの装置部位。',()=>intro('工学','技術図鑑','部品を選んで装置の役割をたどる。')+partsModel()+cards(parts.map(([id,t,d])=>['technology/'+id,t,d])));
for(const [id,t,d,s] of parts) await render('technology/'+id,t,d,()=>intro('技術図鑑',t,d)+`<p>${cite(s)}</p><div class="actions">${button('technology','構造図に戻る')}${a('learn/power','発電の章を読む')}</div>`);
await render('approaches','フュージョンエネルギーの方法を比べる','磁石を使う方法や、レーザーを使う方法。',()=>intro('方法のちがい','どんな方法がある？','磁石やレーザーを使う方法と、研究中の課題を比べる。')+`<div class="compare-list">${[
 ['トカマク','外部コイルとプラズマ電流を利用。','ITER・JET・JT-60SA。長時間運転と安定性を検証。','iter'],
 ['ステラレーター・ヘリカル系','主に外部コイルの立体形状で磁場を形成。','Wendelstein 7-X・LHD。複雑なコイル設計と、熱・粒子排出などを研究。','w7x'],
 ['レーザー慣性閉じ込め','レーザーによる圧縮で、燃料を短時間閉じ込める。','NIF。発電へつなぐには繰り返し運転、標的供給、施設全体の効率が課題。','nif'],
 ].map(([t,x,y,s])=>`<article><h2>${t}</h2><p>${x}</p><p>${y}</p><p>${cite(s)}</p></article>`).join('')}</div>`+note('装置の目的、利得の範囲、運転時間が異なるため、数値だけの順位づけはできません。'));
const world=[
 ['iter','ITER｜フランス','国際共同のトカマク研究装置。発電は行わない。','faq'],
 ['jt60sa','JT-60SA｜日本','日欧協力による超伝導トカマク。プラズマの運転を研究する。','qst'],
 ['lhd','LHD｜日本','NIFSの大型ヘリカル装置。外部コイルで磁場をつくる方式を研究。','nifs'],
 ['w7x','Wendelstein 7-X｜ドイツ','ステラレーターの長時間運転を検証する研究装置。','w7x'],
 ['jet','JET｜英国','D–T反応を研究したトカマク。2023年に最終実験を行った。','jet'],
 ['nif','NIF｜米国','レーザーによる慣性閉じ込め実験を行う施設。','nif'],
];
await render('world','世界の研究プロジェクト','国内外の主なフュージョンエネルギー研究施設と、それぞれが検証するテーマを紹介します。',()=>intro('研究事例','世界の研究プロジェクト','ITER、JT-60SA、LHD、NIFなどの研究装置を紹介します。いずれも将来の発電所そのものではなく、方式や要素技術を検証する施設です。')+`<p class="status-banner"><strong>実績と構想を分けて読む：</strong>ここで紹介する施設は、発電所として電力を供給している施設ではありません。</p>`+cards(world.map(([id,t,d])=>['world/'+id,t,d])));
for(const [id,t,d,s] of world) await render('world/'+id,t,d,()=>intro('研究装置',t,d)+`<p>${cite(s)}</p><p>${a('approaches','方法を比べるする')}</p>`);
await render('news','研究ニュース','一次資料で読む研究成果。',()=>intro('研究成果','研究ニュース','何を測ったか、何がまだ分からないか。過去の成果を一次資料から読む。')+cards(newsRows));
for(const [id,t,date,event,s,what,limit,ex] of research) await render('news/'+id,t,what,()=>intro('研究成果',t,what)+`<article class="prose"><p><strong>発表</strong> ${date}　<strong>実験</strong> ${event}</p><h2>測定の範囲</h2><p>${limit}</p><h2>一次資料</h2><p>${cite(s)}</p><p>${button('explore/'+ex,'関連展示を試す')}</p></article>`);
await render('materials','教材ライブラリー','3種類のワークシート。',()=>intro('家庭・教室向け','教材ライブラリー','予想・観察・考察を記録する。')+cards(materialRows));
for(const [id,t,audience,s,prompts,answer,related] of materials) await render('materials/'+id,t,audience,()=>intro('ワークシート',t,audience)+`<div class="reading-layout"><article class="prose"><h2>学習者用プレビュー</h2><ol>${prompts.map(p=>`<li>${escape(p)}</li>`).join('')}</ol><details><summary>教員向け指導案・解答例</summary><p>まず個人で予想し、対応ページで観察を行う。ペアで根拠を確認した後、考察を記入する。</p><p>解答例：${escape(answer)}</p></details><p>${cite(s)}</p><p>${a(related,'対応する学習ページ')}</p></article><aside class="rail"><h2>ダウンロード</h2><p><a class="button" href="${base}assets/${id}.pdf" download>配布用PDF</a></p><p><a href="${base}assets/${id}.md" download>編集用 Markdown</a></p></aside></div>`);
await render('glossary','科学用語集','本文に登場する科学用語。',()=>intro('参照','科学用語集','本文や展示に登場する言葉を確認する。')+`<dl class="terms">${glossary.map(([t,d,s])=>`<dt>${t}</dt><dd>${d}<br>${cite(s)}</dd>`).join('')}</dl>`);
await render('library','科学的根拠','一次資料と教育用の参考資料。',()=>intro('エビデンス','科学的根拠','各記事内の出典リンクから、該当する資料へ進めます。')+`<ul class="list">${Object.entries(sources).map(([id,[t,url]])=>`<li id="${id}"><h2><a href="${escape(url)}">${escape(t)}</a></h2><p>${['orbit','rms'].includes(id)?'教科書 · モデルの導出':['nif','jet','w7x'].includes(id)?'研究機関による成果報告':'公的機関・研究機関による解説'}</p></li>`).join('')}</ul>`);
const policies=[
 ['about','サイトについて','フュージョンエネルギー発電のしくみや、発電所をつくるために調べていること、国内外の研究例を紹介します。小学5年生以上の学習者や教員、保護者が、出典を確かめながら学べるサイトです。'],
 ['editorial-policy','編集方針','原子力発電とのちがいを説明しつつ、フュージョンエネルギーにも燃料、放射線、材料、保守などの安全課題があることを示します。研究の測定成果、工学実証、将来計画、発電実績を区分し、出典から根拠をたどれるようにします。科学監修、教育監修、公開承認の記録を別々に管理します。協力・協賛関係を明記し、編集判断は根拠と教育上の妥当性に基づきます。'],
 ['corrections','訂正・更新履歴','初期リリース候補を作成。公開後の訂正では、対象記事、訂正日、旧記述、修正内容、根拠を記録します。'],
 ['co-creation','教材制作・共同開発','学校・研究機関・企業との教材づくりでは、対象学年、学習目標、題材、根拠資料、利用条件、希望時期を整理します。資料確認、試作、科学・教育監修、利用条件の確認の順に進めます。連絡窓口は運営者の設定待ちです。'],
 ['terms','利用条件','このサイトは監修前のプレビューです。配布教材は確認用です。外部資料には出典元の条件が適用されます。正式な教材の再配布条件と素材利用条件は公開承認時に確定します。'],
 ['privacy','プライバシー','プレビューにアカウント、送信フォーム、アクセス解析タグは設置していません。検索語はブラウザ内で処理します。外部資料への移動後は各サイトの方針が適用されます。'],
];
for(const [id,t,d] of policies) await render(id,t,d,()=>intro('FUSION LAB.',t,d));
await render('search','サイト内検索','記事・展示・教材を横断して探す。',()=>intro('検索','サイト内検索','見出しと概要から探す。')+`<form class="search-box" role="search"><label for="query">キーワード</label><input type="search" id="query" placeholder="例：磁場"><button type="submit" class="button">検索</button></form><p id="search-count" role="status"></p><ul id="search-results" class="list"></ul>`,false);
await writeFile(out('assets/search-data.js'),'window.fusionIndex = '+JSON.stringify(index).replaceAll('<','\\u003c')+';\n');
await writeFile(out('robots.txt'),'User-agent: *\nDisallow: /\n');
await writeFile(out('assets/materials.json'),JSON.stringify(materials));

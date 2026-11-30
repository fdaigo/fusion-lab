import {mkdir, writeFile, copyFile} from 'node:fs/promises';
import {chapters, sources, parts, exhibits, research, materials, glossary} from './src/content.mjs';

const root = new URL('./preview/', import.meta.url);
const out = path => new URL(path, root);
await mkdir(out('assets/'), {recursive:true});
for (const name of ['style.css','interactions.js','sun.jpg']) await copyFile(new URL('./src/'+name,import.meta.url),out('assets/'+name));

const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const nav = [['learn','学ぶ'],['explore','体験する'],['technology','技術図鑑'],['news','研究ニュース'],['materials','教材']];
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
  const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="description" content="${escape(description)}"><title>${escape(title)}｜FUSION LAB.</title><link rel="stylesheet" href="${base}assets/style.css"><script src="${base}assets/interactions.js" defer></script></head><body data-base="${base}"><a class="skip" href="#main">本文へ</a><div class="review">初期リリース候補 · ${review}</div><header class="mast"><div class="shell mast-inner">${a('','FUSION LAB.','brand')}<nav aria-label="メインメニュー">${nav.map(([id,label])=>`<a href="${href(id)}"${path===id||path.startsWith(id+'/')?' aria-current="page"':''}>${label}</a>`).join('')}${a('search','検索','nav-search')}</nav></div></header><main id="main">${path ? `<div class="shell">${body()}</div>` : body()}</main><footer><div class="shell footer-inner"><div class="footer-brand">${a('','FUSION LAB.','brand')}<p>科学を知り、未来を自分で考える。</p></div><div class="footer-groups"><section><h2>学ぶ・探究する</h2><div class="footer-links">${[['learn','学習チャプター'],['explore','インタラクティブ展示'],['technology','技術図鑑'],['world','世界の研究'],['approaches','方式比較']].map(([p,l])=>a(p,l)).join('')}</div></section><section><h2>出典・運営情報</h2><div class="footer-links">${[['news','研究ニュース'],['materials','教材'],['library','出典'],['glossary','用語'],['about','サイトについて'],['co-creation','共同開発'],['editorial-policy','編集方針'],['corrections','訂正履歴'],['terms','利用条件'],['privacy','プライバシー']].map(([p,l])=>a(p,l)).join('')}</div></section></div><p class="footer-note">初期リリース候補 · ${review}</p></div></footer></body></html>`;
  const dir = path ? out(path+'/') : root;
  await mkdir(dir,{recursive:true});
  await writeFile(new URL('index.html',dir),html);
};
const levelNames=['入門','発展','専門'];
const chapterRows=chapters.map(c=>['learn/'+c.id,c.title,c.lead]);
const exhibitRows=exhibits.map(([id,t,d])=>['explore/'+id,t,d]);
const newsRows=research.map(([id,t,date])=>['news/'+id,t,date]);
const materialRows=materials.map(([id,t,d])=>['materials/'+id,t,d]);

await render('','フュージョンエネルギーを学ぶ','星が輝くしくみから、未来のエネルギーを考える。',()=>`
<section class="hero"><div class="shell hero-inner"><div><p class="eyebrow">フュージョンエネルギーのオンライン科学館</p><h1>星の核融合を、<br>地上で研究する。</h1><p class="lede">太陽が輝くしくみから、地上の研究装置と発電への課題まで。図と展示で、核融合をたどります。</p><div class="actions">${button('learn','7つの問いから学ぶ')}${a('explore','展示を体験する','secondary')}</div></div><figure class="hero-figure"><svg viewBox="0 0 720 365" role="img" aria-labelledby="hero-diagram-title hero-diagram-desc"><title id="hero-diagram-title">太陽と地上の研究装置を見比べる模式図</title><desc id="hero-diagram-desc">左に太陽の中心、右に核融合研究装置の断面を簡略化して描いている。</desc><rect x="1" y="1" width="718" height="363" rx="18" fill="#e7f1f1"/><text x="166" y="52" text-anchor="middle" font-size="20" font-weight="700" fill="#193247">星の中</text><text x="548" y="52" text-anchor="middle" font-size="20" font-weight="700" fill="#193247">地上の研究装置</text><circle cx="166" cy="177" r="95" fill="#e9aa55" stroke="#b85a19" stroke-width="3"/><circle cx="166" cy="177" r="40" fill="#fff0d6" stroke="#b85a19" stroke-width="3"/><circle cx="166" cy="177" r="9" fill="#b85a19"/><ellipse cx="548" cy="177" rx="132" ry="96" fill="none" stroke="#176354" stroke-width="20"/><ellipse cx="548" cy="177" rx="105" ry="70" fill="none" stroke="#8fb5ac" stroke-width="3"/><ellipse cx="548" cy="177" rx="70" ry="39" fill="none" stroke="#b85a19" stroke-width="5" stroke-dasharray="8 8"/><circle cx="548" cy="177" r="7" fill="#b85a19"/><path d="M287 177h125" stroke="#65827f" stroke-width="2" stroke-dasharray="6 8"/><circle cx="350" cy="177" r="5" fill="#65827f"/><text x="166" y="306" text-anchor="middle" font-size="18" fill="#385666">太陽の中心</text><text x="548" y="306" text-anchor="middle" font-size="18" fill="#385666">装置の中のプラズマ</text></svg><figcaption>星の中心と地上の装置を見比べながら、核融合のしくみと条件を学びます。図は説明用の模式図です。</figcaption></figure></div></section>
<section class="shell home-intro"><div><p class="eyebrow">最初の問い</p><h2>太陽は、なぜ光る？</h2></div><div><p>太陽では軽い原子核が結びつく核融合が起き、エネルギーが生まれます。地上では、そのエネルギーを発電に利用する方法が研究されています。</p><p>${cite('nasa')} · ${cite('qst')}</p></div></section>
<section class="shell home-section learning-section"><div class="learning-heading"><div><p class="eyebrow">学習の道すじ</p><h2>問いをたどって、理解を広げよう。</h2></div><p>身近なエネルギーから、太陽、装置、発電、研究の課題へ進みます。</p></div>${cards(chapterRows,'learning-path')}</section>
<section class="wash"><div class="shell exhibit-block"><div class="exhibit-heading"><div><p class="eyebrow">さわって確かめる</p><h2>磁場を強くすると、粒子の軌道は？</h2></div><div><p>スライダーを動かすと、磁場の強さに応じて模式図の軌道半径が変わります。まずは変化を観察してみましょう。</p><p>${a('explore','4つの展示を見る','button')}</p></div></div>${rangeModel('magnet')}</div></section>
<section class="shell closing-grid"><section><p class="eyebrow">装置と工学</p><h2>研究装置のしくみを見てみよう。</h2><p>磁場コイルや真空容器など、装置をつくる部品を図と短い説明でたどれます。</p>${button('technology','技術図鑑を開く')}</section><section><p class="eyebrow">研究成果と教材</p><h2>研究から、授業へ。</h2><p>一次資料で成果と課題を確かめ、観察したことをワークシートにまとめましょう。</p><div class="actions">${a('news','研究ニュース')}${a('materials','教材ライブラリー')}${a('library','出典を確かめる')}</div></section></section>`);

await render('learn','学ぶ','7つの問いから始める。',()=>intro('学習チャプター','学ぶ','気になる問いから始め、入門・発展・専門の順に深める。')+cards(chapterRows,'learning-path'));
function chapterFigure(c) {
  if(c.id==='sun') return `<figure class="diagram sun-compare"><fieldset><legend>太陽のどこを見る？</legend><input type="radio" name="sun" id="surface" checked><label for="surface">表面</label><input type="radio" name="sun" id="core"><label for="core">中心</label><svg viewBox="0 0 440 215" role="img" aria-label="太陽の表面と中心を示す模式図"><circle cx="220" cy="107" r="87" fill="#f8a35f" stroke="#7d392a" stroke-width="3"/><circle class="solar-core" cx="220" cy="107" r="34" fill="#ffe28a" stroke="#7d392a" stroke-width="3"/></svg><p class="surface-copy">表面付近から光が宇宙へ出ていく。</p><p class="core-copy">中心部の核融合でエネルギーが生まれる。</p></fieldset><figcaption>太陽の模式図 · 縮尺と色は説明用</figcaption></figure>`;
  const flows={energy:['エネルギー源','発電','電気を使う'],plasma:['加熱','電離した粒子','磁場で軌道が変わる'],machine:['磁場で保つ','または','短時間で圧縮する'],power:['核融合反応','熱を取り出す','発電・送電'],challenge:['反応の実証','装置の工学実証','発電所の実証'],future:['要件を決める','設計する','条件を検証する']};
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

function rangeModel(type) {
 const magnetic=type==='magnet';
 const label=magnetic?'磁場の強さ（基準に対する倍率）':'温度（絶対温度の倍率）';
 return `<div class="model" data-model="${type}"><figure>${magnetic ? '<svg viewBox="0 0 420 255" role="img" aria-label="磁場に垂直な面で見た円軌道"><circle cx="210" cy="127" r="104" class="reference"/><circle cx="210" cy="127" r="52" class="trace"/><circle cx="262" cy="127" r="7" class="particle"/></svg>' : '<svg viewBox="0 0 420 255" role="img" aria-label="代表的な速さの相対値を棒の長さで表す図"><rect x="64" y="62" width="81" height="39" class="baseline"/><rect class="speed-bar" x="64" y="133" width="162" height="39"/><text x="64" y="51">基準の速さ</text><text x="64" y="122">選択時の速さ</text></svg>'}<figcaption>${magnetic?'破線は磁場1倍の軌道。':'棒の長さは基準に対する速さの比。'}</figcaption></figure><div><label for="model-range">${label}</label><input id="model-range" type="range" min="1" max="${magnetic?4:9}" step="${magnetic?.25:1}" value="${magnetic?2:4}"><output for="model-range">${magnetic?'磁場 2 倍 ／ 半径 50%':'温度 4 倍 ／ 速さ 2 倍'}</output><button class="secondary" type="button" data-reset>初期値に戻す</button></div></div>`;
}
function partsModel(){
 return `<div class="model parts-model" data-model="parts"><figure><svg viewBox="0 0 460 280" role="img" aria-label="ドーナツ型の核融合装置を簡略化した模式図"><ellipse cx="230" cy="140" rx="166" ry="102" class="component" data-shape="magnet" stroke-dasharray="6 6"/><ellipse cx="230" cy="139" rx="139" ry="79" class="component" data-shape="vessel"/><ellipse cx="230" cy="139" rx="117" ry="61" class="component" data-shape="blanket"/><ellipse cx="230" cy="139" rx="93" ry="40" class="component selected" data-shape="plasma"/><path d="M180 217h100" class="component" data-shape="divertor"/><path d="M372 140h63v82h-28" class="component" data-shape="cooling"/><path d="M312 60l22-25h56" class="component" data-shape="sensors"/><path d="M109 198l-36 34h-37" class="component" data-shape="maintenance"/></svg><figcaption>位置関係を概念化した模式図 · 実機の断面・縮尺とは異なる</figcaption></figure><div><div class="part-options">${parts.map(([id,t],i)=>`<button type="button" data-part="${id}" aria-pressed="${i===0}">${t}</button>`).join('')}</div><div aria-live="polite">${parts.map(([id,t,d,s],i)=>`<div data-description="${id}"${i?' hidden':''}><h3>${t}</h3><p>${d}</p><p>${cite(s)}</p></div>`).join('')}</div></div></div>`;
}
const reaction = () => `<figure class="diagram reaction"><fieldset><legend>反応の前後を選ぶ</legend><input type="radio" id="before" name="reaction" checked><label for="before">反応前</label><input type="radio" id="after" name="reaction"><label for="after">反応後</label><div class="before equation"><span>重水素<br>D</span>＋<span>三重水素<br>T</span></div><div class="after equation"><span>ヘリウムの原子核<br>⁴He</span>＋<span>中性子<br>n</span></div></fieldset><figcaption>反応前後の粒子を比べる模式図 · 粒子の大きさや間隔は説明用</figcaption></figure>`;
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
await render('approaches','核融合方式の比較','トカマク、ステラレーター、レーザー慣性閉じ込め。',()=>intro('方式比較','閉じ込め方はどう違う？','閉じ込め方、代表装置、研究課題を同じ軸で見比べる。')+`<div class="compare-list">${[
 ['トカマク','外部コイルとプラズマ電流を利用。','ITER・JET・JT-60SA。長時間運転と安定性を検証。','iter'],
 ['ステラレーター・ヘリカル系','主に外部コイルの立体形状で磁場を形成。','Wendelstein 7-X・LHD。複雑なコイル設計と、熱・粒子排出などを研究。','w7x'],
 ['レーザー慣性閉じ込め','レーザーによる圧縮で、燃料を短時間閉じ込める。','NIF。発電へつなぐには繰り返し運転、標的供給、施設全体の効率が課題。','nif'],
 ].map(([t,x,y,s])=>`<article><h2>${t}</h2><p>${x}</p><p>${y}</p><p>${cite(s)}</p></article>`).join('')}</div>`+note('装置の目的、利得の範囲、運転時間が異なるため、数値だけの順位づけはできません。'));
const world=[
 ['iter','ITER｜フランス','国際共同のトカマク研究装置。発電は行わない。','faq'],
 ['jt60sa','JT-60SA｜日本','日欧協力による超伝導トカマク。プラズマの運転を研究する。','qst'],
 ['lhd','LHD｜日本','核融合科学研究所の大型ヘリカル装置。外部コイルで磁場をつくる方式を研究。','nifs'],
 ['w7x','Wendelstein 7-X｜ドイツ','ステラレーターの長時間運転を検証する研究装置。','w7x'],
 ['jet','JET｜英国','D–T反応を研究したトカマク。2023年に最終実験を行った。','jet'],
 ['nif','NIF｜米国','レーザーによる慣性閉じ込め実験を行う施設。','nif'],
];
await render('world','世界の研究','主要な研究装置の紹介。',()=>intro('研究装置','世界の研究','研究する目的の違いに着目しよう。')+cards(world.map(([id,t,d])=>['world/'+id,t,d])));
for(const [id,t,d,s] of world) await render('world/'+id,t,d,()=>intro('研究装置',t,d)+`<p>${cite(s)}</p><p>${a('approaches','方式を比較する')}</p>`);
await render('news','研究ニュース','一次資料で読む研究成果。',()=>intro('研究成果','研究ニュース','何を測ったか、何がまだ分からないか。過去の成果を一次資料から読む。')+cards(newsRows));
for(const [id,t,date,event,s,what,limit,ex] of research) await render('news/'+id,t,what,()=>intro('研究成果',t,what)+`<article class="prose"><p><strong>発表</strong> ${date}　<strong>実験</strong> ${event}</p><h2>測定の範囲</h2><p>${limit}</p><h2>一次資料</h2><p>${cite(s)}</p><p>${button('explore/'+ex,'関連展示を試す')}</p></article>`);
await render('materials','教材ライブラリー','3種類のワークシート。',()=>intro('家庭・教室向け','教材ライブラリー','予想・観察・考察を記録する。')+cards(materialRows));
for(const [id,t,audience,s,prompts,answer,related] of materials) await render('materials/'+id,t,audience,()=>intro('ワークシート',t,audience)+`<div class="reading-layout"><article class="prose"><h2>学習者用プレビュー</h2><ol>${prompts.map(p=>`<li>${escape(p)}</li>`).join('')}</ol><details><summary>教員向け指導案・解答例</summary><p>まず個人で予想し、対応ページで観察を行う。ペアで根拠を確認した後、考察を記入する。</p><p>解答例：${escape(answer)}</p></details><p>${cite(s)}</p><p>${a(related,'対応する学習ページ')}</p></article><aside class="rail"><h2>ダウンロード</h2><p><a class="button" href="${base}assets/${id}.pdf" download>配布用PDF</a></p><p><a href="${base}assets/${id}.md" download>編集用 Markdown</a></p></aside></div>`);
await render('glossary','科学用語集','本文に登場する科学用語。',()=>intro('参照','科学用語集','本文や展示に登場する言葉を確認する。')+`<dl class="terms">${glossary.map(([t,d,s])=>`<dt>${t}</dt><dd>${d}<br>${cite(s)}</dd>`).join('')}</dl>`);
await render('library','科学的根拠','一次資料と教育用の参考資料。',()=>intro('エビデンス','科学的根拠','各記事内の出典リンクから、該当する資料へ進めます。')+`<ul class="list">${Object.entries(sources).map(([id,[t,url]])=>`<li id="${id}"><h2><a href="${escape(url)}">${escape(t)}</a></h2><p>${['orbit','rms'].includes(id)?'教科書 · モデルの導出':['nif','jet','w7x'].includes(id)?'研究機関による成果報告':'公的機関・研究機関による解説'}</p></li>`).join('')}</ul>`);
const policies=[
 ['about','サイトについて','星が輝くしくみから、未来のエネルギーを考えるオンライン科学館。小学校中学年以上の子どもと保護者を主な読者とし、教員と一般読者にも学びの入口を提供します。'],
 ['editorial-policy','編集方針','測定値、モデル、研究目標を区分し、主要な記述から根拠をたどれるようにします。科学監修、教育監修、公開承認の記録を別々に管理します。協力・協賛関係を明記し、編集判断は根拠と教育上の妥当性に基づきます。'],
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

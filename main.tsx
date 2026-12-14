import {Fragment,useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter,Routes,Route,Link,useLocation,useParams,useSearchParams} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
import {concepts,byId,roots,children,descendants,ancestry,group,relations,comparisons,priorities,frameworkIds,crossIds,urlFor,type Concept} from './catalog';
import {Icon,AtlasArt,tint} from './visuals';

function TreeNode({node,path='',active=''}:{node:Concept,path?:string,active?:string}){
 const kids=children(node.id),[open,setOpen]=useState(false);
 useEffect(()=>{if(active&&descendants(node.id).has(active))setOpen(true)},[active,node.id]);
 return <div className="tree-node"><div className="tree-line"><Link aria-current={active===node.id?'page':undefined} to={urlFor(node.id)}>{!path&&<i className="dot"/>}{node.ja}</Link>{kids.length>0&&<button className={'chev '+(open?'down':'')} aria-label={node.ja+'の下位概念'} aria-expanded={open} onClick={()=>setOpen(!open)}>›</button>}</div>{open&&<div className="branches">{kids.map(k=><TreeNode key={k.id} node={k} path={path+'/'+node.id} active={active}/>)}</div>}</div>
}
function Sidebar({close}:{close:()=>void}){
 const {pathname}=useLocation(),id=pathname.split('/')[2]||'';
 return <aside><button className="mobile-close" onClick={close}>メニューを閉じる ×</button><div className="nav-caption">ナビゲーション</div>{[['/','map','全体体系図'],['/index','list','理論一覧'],['/planning','book','企画用質問シート']].map(([p,i,t])=><Link to={p} key={p} className={'nav-item '+(p===pathname?'selected':'')}><Icon name={i} size={18}/>{t}</Link>)}<div className="line"/><div className="nav-caption">カテゴリー</div>{roots.map((r,i)=><div style={tint(i)} key={r}><TreeNode node={byId[r]} active={id}/></div>)}<div className="side-bottom">
   <span className="nav-caption">Chernevの枠組み</span>
   {frameworkIds.map(key=><Link to={urlFor(key)} key={key} aria-current={key===id?'page':undefined}><Icon name="book" size={16}/>{byId[key].en}</Link>)}
 </div>
 <div className="nav-caption">領域をまたぐ項目</div>
 {crossIds.map(key=><div key={key} style={tint(-1)}><TreeNode node={byId[key]} active={id}/></div>)}
 </aside>
}
function NodeLinks({nodes}:{nodes:Concept[]}){return nodes.length?<div className="tags">{nodes.map(n=><Link key={n.id} to={urlFor(n.id)}>{n.ja}</Link>)}</div>:<span className="muted">該当なし</span>}
function DomainCard({id,index}:{id:string,index:number}){
 const n=byId[id],[open,setOpen]=useState(false),kids=children(id);
 return <article className="domain" style={tint(index)}><div className="domain-top"><span className="symbol"><Icon name={id} size={23}/></span><span className="domain-num">DOMAIN {String(index+1).padStart(2,'0')}</span></div><Link className="domain-title" to={urlFor(id)}><h3>{n.ja}</h3><span>{n.en}</span></Link><p>{n.definition}</p>
 <p><strong>{domainQuestions[id]}</strong></p>
 <button className="domain-toggle" onClick={()=>setOpen(!open)} aria-expanded={open}><span><Icon name="map" size={14}/>{descendants(id).size} 件の概念</span><b>{open?'−':'＋'}</b></button>{open&&<div className="card-tree">{kids.map(k=><TreeNode node={k} key={k.id} path={id}/>)}</div>}</article>
}
function Crumbs({items=[]}:{items?:Concept[]}){return <nav aria-label="パンくずリスト" className="crumb"><Link to="/"><Icon name="home" size={14}/> ホーム</Link><span>›</span>{items.length?items.map((n,i)=><Fragment key={n.id}>{i>0&&<span>›</span>}{i===items.length-1?n.ja:<Link to={urlFor(n.id)}>{n.ja}</Link>}</Fragment>):'全体体系図'}</nav>}
function FrameworkGuide(){
 const labels=['対象市場を捉える','三者の価値を定める','施策を組み立てる'];
 return <section className="framework-guide" aria-label="Chernevの枠組み">
   <h2>Alexander Chernevの枠組み</h2>
   <div>{frameworkIds.map((key,i)=><Link to={urlFor(key)} key={key}>
     <b>{byId[key].en.split(' ')[0]}</b><span>{labels[i]}</span><span aria-hidden="true">›</span>
   </Link>)}</div>
 </section>
}
function Home(){return <><Crumbs/><section className="hero"><AtlasArt/><div className="hero-copy"><div className="kicker"><i/>MARKETING THEORY ATLAS</div><h1>マーケティング理論の体系図</h1><p>5つの領域から理論のつながりをたどり、<br/>Webサイトの設計と評価に活かす。</p><div className="hero-stats"><span><Icon name="map" size={15}/>5 領域</span><span><Icon name="book" size={15}/>{concepts.length} 項目</span></div></div></section><FrameworkGuide/><section className="overview"><div className="section-head"><div><div className="eyebrow">WEB PLANNING</div><h2>Web制作の5領域</h2></div><Link className="index-link" to="/index"><Icon name="list" size={16}/> 理論一覧</Link></div><div className="cards">{roots.map((r,i)=><DomainCard id={r} index={i} key={r}/>)}</div></section>
 <section className="cross-links">
   <h2>領域をまたぐ項目</h2>
   <Link to={urlFor('eeat')}>E-E-A-T <span>情報の信頼性を確かめる</span></Link>
   <Link to={urlFor('product-marketing')}>プロダクトマーケティング <span>市場投入から利用拡大までを考える</span></Link>
 </section>
 <Link className="index-link" to="/planning"><Icon name="book" size={16}/>企画用質問シートを開く</Link>
 <section className="note"><Icon name="info"/><div><h3>この体系図の読み方</h3>
 <p>5領域は、Chernevの枠組みを参考にWeb制作向けに整理した暫定分類です。実際のページでは、複数の領域を一つの見出しで扱うこともできます。</p>
 <p>「＋」で領域内の項目を開けます。詳細ページでは、同じ観点で比較できる項目を「並列」、一緒に検討したい項目を「関連」として示します。</p>
 </div></section></>}
const normalized=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/[\s・‐‑–—-]/g,'');
function Directory(){const [params,setParams]=useSearchParams();const q=params.get('q')||'',cat=params.get('category')||'';const members=frameworkIds.includes(cat)?new Set(children(cat).map(c=>c.id)):descendants(cat);const entries=concepts.filter(n=>(!cat||cat===n.id||members.has(n.id))&&normalized(n.ja+n.en+n.id).includes(normalized(q)));function update(key:string,v:string){const next=new URLSearchParams(params);if(v)next.set(key,v);else next.delete(key);setParams(next,{replace:true})}
 return <><Crumbs items={[{id:'index',ja:'理論一覧'} as Concept]}/><div className="eyebrow">THEORY INDEX</div><h1 className="page-title">理論一覧</h1><div className="filters"><label>理論名<input className="form-control" type="search" value={q} onChange={e=>update('q',e.target.value)} placeholder="日本語・英語で検索"/></label><label>カテゴリー<select className="form-select" value={cat} onChange={e=>update('category',e.target.value)}><option value="">すべての領域</option>{[...roots,...frameworkIds,...crossIds].map(id=><option key={id} value={id}>{byId[id].ja}</option>)}</select></label></div><p className="count">{entries.length} 件の項目</p><div className="directory">{entries.map(n=><Link key={n.id} to={urlFor(n.id)} style={tint(roots.indexOf(group(n)))}><i className="dot"/><div><strong>{n.ja}</strong><small>{n.en}</small></div><span className="end">›</span></Link>)}</div>{!entries.length&&<p>一致する理論がありません。名称やカテゴリーを変更してください。</p>}</>}
const planningPrompts = [
  ['understanding', '誰が、どんな場面で、何に困っていますか？　今はどう対処していますか？',
    'なぜ今、その需要が生まれていますか？　市場や社会の変化も考えてみましょう。','five-c'],
  ['proposition', 'その人の何がどれだけ良くなりますか？',
    '競合や今のやり方と比べて、自社を選ぶ理由は何ですか？','positioning'],
  ['design', 'その変化を、どんな商品・サービスや仕組みで実現しますか？',
    '自社のどんな設備・技術・体制があるから実現できますか？','company'],
  ['communication', 'どこで、どうやって自社の存在を知ってもらいますか？',
    '検討する人に、どの接点で何を見せれば、その価値を信じてもらえますか？','eeat'],
  ['delivery', 'どこで申し込み、いつ・どこで受け取り、どう使い始められますか？',
    '費用、手続き、待ち時間など、利用を妨げる負担をどう減らしますか？','distribution'],
];

function PlanningSheet() {
  return <article className="detail">
    <nav className="crumb" aria-label="パンくずリスト"><Link to="/">ホーム</Link><span>›</span>企画用質問シート</nav>
    <h1 className="page-title">企画用質問シート</h1>
    <p>5つの領域と事業性について、各項目に1〜2行で答えてください。未確認の内容には「仮説」と添えてください。</p>
    <ol className="list-unstyled">
      {planningPrompts.map(([id, question, followUp, hint], index) => <li key={id} className="detail-intro mb-3" style={tint(roots.indexOf(id))}>
        <h2 className="h5"><Link to={urlFor(id)}>{index + 1}. {byId[id].ja}</Link></h2>
        <p className="mb-1">{question}</p>
        <p className="mb-2">{followUp}</p>
        <Link className="hint-link" to={urlFor(hint)}>{byId[hint].ja}を参照 ›</Link>
      </li>)}
    </ol>
    <section><h2>事業性の確認</h2>
      <p>自社には、提供コストに見合う利益や継続受注が見込めますか？　協力者には、負担に見合う報酬や取引機会がありますか？</p>
      <NodeLinks nodes={children('three-v')}/>
    </section>
    <section><h2>企画を一文でまとめる</h2>
      <p className="example">［対象者］が［場面・課題］に直面したとき、［手段］で［得られる変化］を実現する。</p>
    </section>
    <section><h2>実施条件と成功の判断</h2>
      <ul><li>誰が担当し、いつまでに、いくらの予算で実施しますか？</li>
      <li>いつまでに、何が、どれだけ変われば成功ですか？</li></ul>
    </section>
    <Link className="index-link" to="/">全体体系図へ戻る</Link>
  </article>;
}

function Missing(){return <><h1>項目が見つかりません</h1><Link to="/">全体体系図へ戻る</Link></>}
const domainQuestions: Partial<Record<string, string>> = {
  understanding: '誰が、いつ・どこで、何に困っているか。なぜ今なのか。',
  proposition: '顧客の何がどれだけ良くなるか。自社と協力者は何を得るか。',
  design: 'どんな商品や仕組みで実現するか。なぜ自社ならできるか。',
  communication: '誰に、いつ・どこで知ってもらい、何をどう伝えるか。',
  delivery: 'どこで申し込み、いつ受け取れるか。利用の妨げは何か。',
};

function Connections({n}:{n:Concept}){
 const peers=comparisons(n.id);
 return <section><h2>概念のつながり</h2><dl>
   <div><dt>上位概念</dt><dd><NodeLinks nodes={n.parents.map(p=>byId[p])}/></dd></div>
   <div><dt>{frameworkIds.includes(n.id)?'構成要素':'下位概念'}</dt><dd><NodeLinks nodes={children(n.id)}/></dd></div>
   <div><dt>並列する概念</dt><dd>{peers.length?peers.map(({label,nodes})=><div key={label} className="peer-group">
     <small className="muted d-block mb-1">{label}</small><NodeLinks nodes={nodes}/>
   </div>):<span className="muted">指定なし</span>}</dd></div>
   <div><dt>関連する概念</dt><dd><NodeLinks nodes={relations(n)}/></dd></div>
 </dl></section>
}
function Detail(){const {id=''}=useParams(),n=byId[id];if(!n||!Object.hasOwn(byId,id))return <Missing/>;
 const i=roots.indexOf(group(n));
 return <article className="detail" style={tint(i)}><Crumbs items={[...ancestry(n),n]}/><div className="detail-intro"><div className="eyebrow">{n.en}</div><h1 className="page-title">{n.ja}</h1><p>{n.definition}</p>
 {domainQuestions[id] && <p className="mb-0"><strong>{domainQuestions[id]}</strong></p>}
 </div><section><h2>目的</h2><p>{n.purpose}</p>
 {id==='understanding'&&<Link to={urlFor('five-c')}>5-Cで顧客を取り巻く市場を確認する</Link>}
 {id==='seven-t'&&<p>本図鑑では、Communicationを「価値伝達」、Distributionを「流通・提供経路」として掲載しています。</p>}
 {crossIds.includes(id)&&<p className="muted">本図鑑では5領域を横断する{id==='eeat'?'評価の観点':'活動'}として扱います。</p>}
 </section><Connections n={n}/><section><h2>Web制作への応用</h2><p>{n.application}</p><div className="example"><h3>コンテンツ例</h3>{n.example}</div></section><section><h2>コーポレートサイトでの重要度</h2><b className="rating">{'●'.repeat(n.importance)}{'○'.repeat(5-n.importance)}　{n.importance} / 5</b><p className="mb-1">{priorities[n.importance-1]}。</p>
 <details className="rubric"><summary>5段階の評価基準</summary>
 <p>一般的な企業サイトで検討する優先度を、本図鑑が独自に評価しています。業種やサイトの目的で優先度は変わります。</p>
 <ol reversed>{[...priorities].reverse().map(p=><li key={p}>{p}</li>)}</ol></details></section><section><h2>参考文献・出典</h2><a href={n.url} target="_blank" rel="noreferrer">{n.source}</a><p className="muted">上位・並列・関連の配置は、本図鑑での探索用の整理を含みます。</p></section><Link className="index-link" to="/"><Icon name="map" size={16}/>全体体系図へ戻る</Link></article>}
function Header({menu}:{menu:()=>void}){const ref=useRef<HTMLInputElement>(null), [q,setQ]=useState(''),[focused,setFocused]=useState(false);const loc=useLocation();useEffect(()=>{setQ('');setFocused(false)},[loc.pathname,loc.search]);useEffect(()=>{function key(e:KeyboardEvent){if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes((e.target as HTMLElement).tagName)){e.preventDefault();ref.current?.focus()}}window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[]);const term=normalized(q.trim()),matches=concepts.filter(n=>normalized(n.ja+n.en+n.id).includes(term)).slice(0,6); const searchUrl='/index?q='+encodeURIComponent(q.trim());
 return <header><button className="mobile-menu" onClick={menu} aria-label="メニューを開く"><Icon name="menu"/></button><Link to="/" className="brand"><span className="logo"><Icon name="design" size={25}/></span>マーケティング理論図鑑</Link><div className="quick-search" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setFocused(false)}}><Icon name="search" size={17}/><input aria-label="理論名を検索" ref={ref} type="search" placeholder="理論名を検索..." value={q} onFocus={()=>setFocused(true)} onChange={e=>setQ(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){window.location.hash=searchUrl;ref.current?.blur()}if(e.key==='Escape'){ref.current?.blur();setFocused(false)}}}/><kbd>/</kbd>{focused&&term&&<div className="suggest">{matches.map(n=><Link to={urlFor(n.id)} key={n.id}>{n.ja}<small>{n.en}</small></Link>)}<Link to={searchUrl}>{matches.length?'すべての検索結果を見る':'一致する項目がありません · 理論一覧へ'}</Link></div>}</div></header>}
function App(){const [menu,setMenu]=useState(false),loc=useLocation();useEffect(()=>{setMenu(false);window.scrollTo(0,0);const n=byId[loc.pathname.split('/')[2]];document.title=(n?.ja||(loc.pathname==='/planning'?'企画用質問シート':loc.pathname==='/index'?'理論一覧':'全体体系図'))+' | マーケティング理論図鑑'},[loc.pathname]);return <div className={menu?'app menu-open':'app'}><Header menu={()=>setMenu(!menu)}/>{menu&&<button className="backdrop" aria-label="メニューを閉じる" onClick={()=>setMenu(false)}/>}<Sidebar close={()=>setMenu(false)}/><main><div className="content"><Routes><Route path="/" element={<Home/>}/><Route path="/planning" element={<PlanningSheet/>}/><Route path="/index" element={<Directory/>}/><Route path="/theory/:id" element={<Detail/>}/><Route path="*" element={<Missing/>}/></Routes></div></main></div>}
createRoot(document.getElementById('root')!).render(<HashRouter><App/></HashRouter>);

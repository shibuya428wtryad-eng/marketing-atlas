import frameworks from './frameworks.json';
import communication from './communication.json';
export interface Concept {id:string; en:string; ja:string; parents:string[]; related:string[]; definition:string; purpose:string; application:string; example:string; importance:number; source:string; url:string}
const reference = 'https://chernev.com/wp-content/uploads/2025/09/StrategicMarketingManagement-11thEdition-Chernev.pdf';
const editorial = '本図鑑のWeb制作向け暫定分類（骨格の参考：Chernev, Strategic Marketing Management）';
const base = [
 ['understanding','Customer Understanding','顧客理解','顧客の状況や行動を捉え、誰に価値を届けるかを見極める。','対象者が求める情報を把握する。','閲覧者が相談に至るまでの疑問を書き出し、ページごとに答えを割り当てる。','初めて検討する人の疑問をまとめた導入ガイド。'],
 ['proposition','Value Proposition','価値提案','顧客・自社・協力者にとっての価値を明確にする。','事業として成立する価値の組み合わせを定める。','対象者・得られる変化・選ぶ理由をトップページの主文にまとめる。','「月次集計を翌営業日に終えたい経理部へ」という対象者と成果を示す見出し。'],
 ['design','Value Design','価値設計','商品、サービス、ブランド、価格など、価値を生む要素を設計する。','提供条件と顧客が感じる便益を整合させる。','サービス詳細に機能・サポート範囲・価格をまとめ、比較できるようにする。','サポート内容と月額費用を並べたプラン比較表。'],
 ['communication','Value Communication','価値伝達','顧客が価値を理解し、信頼して選べるように伝える。','顧客の判断に必要な情報と根拠を届ける。','課題・解決策・根拠・相談導線の順序をワイヤーフレームに落とし込む。','課題別の導入事例と、その事例を担当した専門家の紹介。'],
 ['delivery','Value Delivery','価値提供','顧客が商品やサービスを受け取るまでの経路を整える。','購入から利用開始までの障壁を減らす。','対象地域・申込経路・納期を一か所にまとめる。','地域を選ぶと対応窓口を確認できる販売店一覧。'],
 ['selling','Marketing and Sales Approaches','マーケティング・訴求戦略','顧客の検討状況に合わせて、提案の切り口を選ぶ。','提供価値のどの側面を前面に出すか決める。','機能比較中の人と課題整理中の人で入口を分ける。','「機能から探す」と「お悩みから探す」の二つの入口。'],
 ['trust','Credibility and Authority','信頼性・権威性の形成','主張を支える根拠を示し、意思決定に伴う不安を減らす。','提供者の実績や説明の確かさを検討できるようにする。','実績の条件・担当者・確認日を各ページに添える。','測定方法と期間を明記した改善事例。'],
 ['difference','Branding and Differentiation','ブランド・差別化戦略','顧客の記憶に残る特徴と、他の選択肢との違いを伝える。','比較の際に思い出される理由を作る。','対象者の比較軸に沿ってブランドの約束と実績を対応づける。','短納期を支える自社生産工程の紹介。'],
 ['copy','Copywriting and Content Structure','コピーライティング・コンテンツ構成','読み手が理解しやすい順番で、情報や主張を組み立てる。','ページを読み進める順序に沿って疑問を解消する。','読者の課題、便益、証拠を見出しにして順番を検討する。','手作業の負担から導入後の業務までを追うサービス紹介。']
];
export const roots=base.slice(0,5).map(x=>x[0]);
export const concepts:Concept[]=[...base.map(([id,en,ja,definition,purpose,application,example],i)=>({id,en,ja,definition,purpose,application,example,parents:i<5?[]:['communication'],related:i===1?['three-v']:i>=2&&i<=4?['seven-t']:[],importance:i===4?4:5,source:editorial,url:reference})),...frameworks,...communication];
export const byId=Object.fromEntries(concepts.map(n=>[n.id,n]));
export const children=(id:string)=>concepts.filter(n=>n.parents.includes(id));
export function ancestry(n:Concept):Concept[]{const p=byId[n.parents[0]]; return p?[...ancestry(p),p]:[]}
export const group=(n:Concept)=>(ancestry(n)[0]||n).id;
export function descendants(id:string):Set<string>{return new Set(children(id).flatMap(c=>[c.id,...descendants(c.id)]))}
export const relations=(n:Concept)=>concepts.filter(c=>n.related.includes(c.id)||c.related.includes(n.id));
export const urlFor=(id:string)=>'/theory/'+id;

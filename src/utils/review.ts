export type ReviewStatus="again"|"hard"|"good"|"easy";
export type WordReview={wordId:number;correctCount:number;wrongCount:number;interval:number;nextReview:string;lastReviewed:string};
const KEY="hsk-learning-game-reviews";
const LEGACY_ID_MAP:Record<number,number>={1:1146,2:1221,3:1200,4:1204,5:1071,6:1188,7:1013,8:1115,9:1144,10:1241};
export function createReview(wordId:number):WordReview{return{wordId,correctCount:0,wrongCount:0,interval:0,nextReview:new Date().toISOString(),lastReviewed:""};}
export function updateReview(review:WordReview,status:ReviewStatus):WordReview {
 const now=new Date();
 const interval=status==="again"?0:status==="hard"?Math.max(1,Math.ceil(review.interval*1.2)):status==="good"?(review.interval===0?1:Math.round(review.interval*2)):(review.interval===0?2:Math.round(review.interval*3));
 const due=new Date(now);due.setDate(due.getDate()+interval);
 return{wordId:review.wordId,correctCount:review.correctCount+(status==="again"?0:1),wrongCount:review.wrongCount+(status==="again"?1:0),interval,nextReview:due.toISOString(),lastReviewed:now.toISOString()};
}
export function isDueForReview(review:WordReview,now=Date.now()):boolean{const time=Date.parse(review.nextReview);return Number.isFinite(time)&&time<=now;}
export function loadReviews():Record<number,WordReview>{
 try{const raw=typeof window==="undefined"?null:window.localStorage.getItem(KEY);if(!raw)return{};const parsed=JSON.parse(raw) as Record<string,Partial<WordReview>>;const safe:Record<number,WordReview>={};
  for(const [key,value] of Object.entries(parsed)){const legacyId=Number(key);if(!Number.isInteger(legacyId)||legacyId<=0||!value||typeof value!=="object"||typeof value.nextReview!=="string")continue;const id=LEGACY_ID_MAP[legacyId]??legacyId;safe[id]={wordId:id,correctCount:Number.isFinite(value.correctCount)?Math.max(0,Number(value.correctCount)):0,wrongCount:Number.isFinite(value.wrongCount)?Math.max(0,Number(value.wrongCount)):0,interval:Number.isFinite(value.interval)?Math.max(0,Number(value.interval)):0,nextReview:value.nextReview,lastReviewed:typeof value.lastReviewed==="string"?value.lastReviewed:""};}return safe;
 }catch{return{};}
}
export function saveReviews(reviews:Record<number,WordReview>):void{try{if(typeof window!=="undefined")window.localStorage.setItem(KEY,JSON.stringify(reviews));}catch{/* Browser storage can be unavailable or full. */}}

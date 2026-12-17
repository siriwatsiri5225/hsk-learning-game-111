export type GameProgress = {
  learnedIds:number[]; exp:number; goal:number; correct:number; attempts:number;
  listeningCorrect:number; listeningAttempts:number;
  todayCount:number; todayDate:string;
};
const STORAGE_KEY="hsk-learning-game-progress";
const LEGACY_ID_MAP:Record<number,number>={1:1146,2:1221,3:1200,4:1204,5:1071,6:1188,7:1013,8:1115,9:1144,10:1241};
function todayKey():string {
 const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
const defaults=():GameProgress=>({learnedIds:[],exp:0,goal:7,correct:0,attempts:0,listeningCorrect:0,listeningAttempts:0,todayCount:0,todayDate:todayKey()});
function storage():Storage|null { try{return typeof window==="undefined"?null:window.localStorage;}catch{return null;} }
export function loadProgress():GameProgress {
 try {
  const raw=storage()?.getItem(STORAGE_KEY); if(!raw)return defaults();
  const parsed=JSON.parse(raw) as Partial<GameProgress>; const base=defaults();
  const value:GameProgress={
   ...base,...parsed,
   learnedIds:Array.isArray(parsed.learnedIds)?[...new Set(parsed.learnedIds.filter((v):v is number=>Number.isInteger(v)&&v>0).map(id=>LEGACY_ID_MAP[id]??id))]:[],
   exp:Number.isFinite(parsed.exp)?Math.max(0,Number(parsed.exp)):0,
   goal:Number.isFinite(parsed.goal)?Math.max(1,Number(parsed.goal)):7,
   correct:Number.isFinite(parsed.correct)?Math.max(0,Number(parsed.correct)):0,
   attempts:Number.isFinite(parsed.attempts)?Math.max(0,Number(parsed.attempts)):0,
   listeningCorrect:Number.isFinite(parsed.listeningCorrect)?Math.max(0,Number(parsed.listeningCorrect)):0,
   listeningAttempts:Number.isFinite(parsed.listeningAttempts)?Math.max(0,Number(parsed.listeningAttempts)):0,
   todayCount:Number.isFinite(parsed.todayCount)?Math.max(0,Number(parsed.todayCount)):0,
   todayDate:typeof parsed.todayDate==="string"?parsed.todayDate:base.todayDate
  };
  if(value.todayDate!==todayKey()){value.todayCount=0;value.todayDate=todayKey();}
  return value;
 } catch{return defaults();}
}
export function saveProgress(progress:GameProgress):void { try{storage()?.setItem(STORAGE_KEY,JSON.stringify(progress));}catch{/* Browser storage can be unavailable or full. */} }

export type GameProgress = {
  learnedIds:number[]; exp:number; goal:number; correct:number; attempts:number;
  todayCount:number; todayDate:string;
};
const STORAGE_KEY="hsk-learning-game-progress";
function todayKey():string {
 const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
const defaults=():GameProgress=>({learnedIds:[],exp:0,goal:7,correct:0,attempts:0,todayCount:0,todayDate:todayKey()});
function storage():Storage|null { try{return typeof window==="undefined"?null:window.localStorage;}catch{return null;} }
export function loadProgress():GameProgress {
 try {
  const raw=storage()?.getItem(STORAGE_KEY); if(!raw)return defaults();
  const parsed=JSON.parse(raw) as Partial<GameProgress>; const base=defaults();
  const value:GameProgress={
   ...base,...parsed,
   learnedIds:Array.isArray(parsed.learnedIds)?[...new Set(parsed.learnedIds.filter((v):v is number=>Number.isInteger(v)&&v>0))]:[],
   exp:Number.isFinite(parsed.exp)?Math.max(0,Number(parsed.exp)):0,
   goal:Number.isFinite(parsed.goal)?Math.max(1,Number(parsed.goal)):7,
   correct:Number.isFinite(parsed.correct)?Math.max(0,Number(parsed.correct)):0,
   attempts:Number.isFinite(parsed.attempts)?Math.max(0,Number(parsed.attempts)):0,
   todayCount:Number.isFinite(parsed.todayCount)?Math.max(0,Number(parsed.todayCount)):0,
   todayDate:typeof parsed.todayDate==="string"?parsed.todayDate:base.todayDate
  };
  if(value.todayDate!==todayKey()){value.todayCount=0;value.todayDate=todayKey();}
  return value;
 } catch{return defaults();}
}
export function saveProgress(progress:GameProgress):void { try{storage()?.setItem(STORAGE_KEY,JSON.stringify(progress));}catch{/* Browser storage can be unavailable or full. */} }

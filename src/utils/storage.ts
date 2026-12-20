export type CharacterWritingStat = { attempts:number; completions:number; mistakes:number; strokeMistakes:Record<string,number>; lastPracticedAt:string };
export type GameProgress = {
  learnedIds:number[]; backlogIds:number[]; exp:number; goal:number; correct:number; attempts:number;
  listeningCorrect:number; listeningAttempts:number; grammarCorrect:number; grammarAttempts:number; writingAttempts:number; writingRecognized:number; writingPracticedIds:number[]; writingNeedsPracticeIds:number[]; writingCharacterStats:Record<string,CharacterWritingStat>; sentenceCorrect:number; sentenceAttempts:number; todaySentenceCorrect:number; weekSentenceCorrect:number; restDays:number[]; streak:number; lastStudyDate:string;
  todayCount:number; todayDate:string; todayReviewCount:number; todayReviewedIds:number[]; todayListeningCorrect:number; todayGrammarCorrect:number;
  coins:number; hintTokens:number; claimedQuestIds:string[]; ownedCosmeticIds:string[]; equippedOutfitId:string|null; equippedAccessoryId:string|null; giftInventory:Record<string,number>;
  weekKey:string; weekNewWords:number; weekReviewedIds:number[]; weekListeningCorrect:number; weekGrammarCorrect:number; weeklyClaimedQuestIds:string[];
};
const STORAGE_KEY="hsk-learning-game-progress";
const LEGACY_ID_MAP:Record<number,number>={1:1146,2:1221,3:1200,4:1204,5:1071,6:1188,7:1013,8:1115,9:1144,10:1241};
function todayKey():string {
 const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
export function getWeekKey(date=new Date()):string {
 const thursday=new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()));
 thursday.setUTCDate(thursday.getUTCDate()+3-((thursday.getUTCDay()+6)%7));
 const weekYear=thursday.getUTCFullYear();
 const firstThursday=new Date(Date.UTC(weekYear,0,4));
 firstThursday.setUTCDate(firstThursday.getUTCDate()+3-((firstThursday.getUTCDay()+6)%7));
 const week=1+Math.round((thursday.getTime()-firstThursday.getTime())/604800000);
 return `${weekYear}-W${String(week).padStart(2,"0")}`;
}
const defaults=():GameProgress=>({learnedIds:[],backlogIds:[],exp:0,goal:7,correct:0,attempts:0,listeningCorrect:0,listeningAttempts:0,grammarCorrect:0,grammarAttempts:0,writingAttempts:0,writingRecognized:0,writingPracticedIds:[],writingNeedsPracticeIds:[],writingCharacterStats:{},sentenceCorrect:0,sentenceAttempts:0,todaySentenceCorrect:0,weekSentenceCorrect:0,restDays:[0,6],streak:0,lastStudyDate:"",todayCount:0,todayDate:todayKey(),todayReviewCount:0,todayReviewedIds:[],todayListeningCorrect:0,todayGrammarCorrect:0,coins:0,hintTokens:0,claimedQuestIds:[],ownedCosmeticIds:[],equippedOutfitId:null,equippedAccessoryId:null,giftInventory:{},weekKey:getWeekKey(),weekNewWords:0,weekReviewedIds:[],weekListeningCorrect:0,weekGrammarCorrect:0,weeklyClaimedQuestIds:[]});
function normalizeWritingCharacterStats(input:unknown):Record<string,CharacterWritingStat> {
 if(!input||typeof input!=="object"||Array.isArray(input))return {};
 const result:Record<string,CharacterWritingStat>={};
 for(const [character,raw] of Object.entries(input).slice(0,3000)){
  if(Array.from(character).length!==1||!raw||typeof raw!=="object"||Array.isArray(raw))continue;
  const item=raw as Partial<CharacterWritingStat>;
  const rawStrokes=item.strokeMistakes;
  const strokeMistakes:Record<string,number>={};
  if(rawStrokes&&typeof rawStrokes==="object"&&!Array.isArray(rawStrokes)){
   for(const [stroke,count] of Object.entries(rawStrokes).slice(0,40)){
    const number=Number(count);
    if(/^[1-9][0-9]*$/.test(stroke)&&Number.isFinite(number)&&number>0)strokeMistakes[stroke]=Math.floor(number);
   }
  }
  result[character]={
   attempts:Number.isFinite(item.attempts)?Math.max(0,Math.floor(Number(item.attempts))):0,
   completions:Number.isFinite(item.completions)?Math.max(0,Math.floor(Number(item.completions))):0,
   mistakes:Number.isFinite(item.mistakes)?Math.max(0,Math.floor(Number(item.mistakes))):0,
   strokeMistakes,
   lastPracticedAt:typeof item.lastPracticedAt==="string"?item.lastPracticedAt:""
  };
 }
 return result;
}
function storage():Storage|null { try{return typeof window==="undefined"?null:window.localStorage;}catch{return null;} }
export function loadProgress():GameProgress {
 try {
  const raw=storage()?.getItem(STORAGE_KEY); if(!raw)return defaults();
  const parsed=JSON.parse(raw) as Partial<GameProgress>; const base=defaults();
  const value:GameProgress={
   ...base,...parsed,
   learnedIds:Array.isArray(parsed.learnedIds)?[...new Set(parsed.learnedIds.filter((v):v is number=>Number.isInteger(v)&&v>0).map(id=>LEGACY_ID_MAP[id]??id))]:[],
   backlogIds:Array.isArray(parsed.backlogIds)?[...new Set(parsed.backlogIds.filter((v):v is number=>Number.isInteger(v)&&v>0).map(id=>LEGACY_ID_MAP[id]??id))]:[],
   exp:Number.isFinite(parsed.exp)?Math.max(0,Number(parsed.exp)):0,
   goal:Number.isFinite(parsed.goal)?Math.max(1,Number(parsed.goal)):7,
   correct:Number.isFinite(parsed.correct)?Math.max(0,Number(parsed.correct)):0,
   attempts:Number.isFinite(parsed.attempts)?Math.max(0,Number(parsed.attempts)):0,
   listeningCorrect:Number.isFinite(parsed.listeningCorrect)?Math.max(0,Number(parsed.listeningCorrect)):0,
   listeningAttempts:Number.isFinite(parsed.listeningAttempts)?Math.max(0,Number(parsed.listeningAttempts)):0,
   grammarCorrect:Number.isFinite(parsed.grammarCorrect)?Math.max(0,Number(parsed.grammarCorrect)):0,
   grammarAttempts:Number.isFinite(parsed.grammarAttempts)?Math.max(0,Number(parsed.grammarAttempts)):0,
   writingAttempts:Number.isFinite(parsed.writingAttempts)?Math.max(0,Number(parsed.writingAttempts)):0,
   writingRecognized:Number.isFinite(parsed.writingRecognized)?Math.max(0,Number(parsed.writingRecognized)):0,
   writingPracticedIds:Array.isArray(parsed.writingPracticedIds)?[...new Set(parsed.writingPracticedIds.filter((id):id is number=>Number.isInteger(id)&&id>0).map(id=>LEGACY_ID_MAP[id]??id))]:[],
   writingNeedsPracticeIds:Array.isArray(parsed.writingNeedsPracticeIds)?[...new Set(parsed.writingNeedsPracticeIds.filter((id):id is number=>Number.isInteger(id)&&id>0).map(id=>LEGACY_ID_MAP[id]??id))]:[],
   writingCharacterStats:normalizeWritingCharacterStats(parsed.writingCharacterStats),
   sentenceCorrect:Number.isFinite(parsed.sentenceCorrect)?Math.max(0,Number(parsed.sentenceCorrect)):0,
   sentenceAttempts:Number.isFinite(parsed.sentenceAttempts)?Math.max(0,Number(parsed.sentenceAttempts)):0,
   todaySentenceCorrect:Number.isFinite(parsed.todaySentenceCorrect)?Math.max(0,Number(parsed.todaySentenceCorrect)):0,
   weekSentenceCorrect:Number.isFinite(parsed.weekSentenceCorrect)?Math.max(0,Number(parsed.weekSentenceCorrect)):0,
   restDays:Array.isArray(parsed.restDays)&&new Set(parsed.restDays.filter((v):v is number=>Number.isInteger(v)&&v>=0&&v<=6)).size===2?[...new Set(parsed.restDays.filter((v):v is number=>Number.isInteger(v)&&v>=0&&v<=6))].slice(0,2):[0,6],
   streak:Number.isFinite(parsed.streak)?Math.max(0,Number(parsed.streak)):0,
   lastStudyDate:typeof parsed.lastStudyDate==="string"?parsed.lastStudyDate:"",
   todayCount:Number.isFinite(parsed.todayCount)?Math.max(0,Number(parsed.todayCount)):0,
   todayDate:typeof parsed.todayDate==="string"?parsed.todayDate:base.todayDate,
   todayReviewCount:Number.isFinite(parsed.todayReviewCount)?Math.max(0,Number(parsed.todayReviewCount)):0,
   todayReviewedIds:Array.isArray(parsed.todayReviewedIds)?[...new Set(parsed.todayReviewedIds.filter((id):id is number=>Number.isInteger(id)&&id>0).map(id=>LEGACY_ID_MAP[id]??id))]:[],
   todayListeningCorrect:Number.isFinite(parsed.todayListeningCorrect)?Math.max(0,Number(parsed.todayListeningCorrect)):0,
   todayGrammarCorrect:Number.isFinite(parsed.todayGrammarCorrect)?Math.max(0,Number(parsed.todayGrammarCorrect)):0,
   coins:Number.isFinite(parsed.coins)?Math.max(0,Number(parsed.coins)):0,
   hintTokens:Number.isFinite(parsed.hintTokens)?Math.max(0,Math.floor(Number(parsed.hintTokens))):0,
   claimedQuestIds:Array.isArray(parsed.claimedQuestIds)?[...new Set(parsed.claimedQuestIds.filter((id):id is string=>typeof id==="string"))]:[],
   ownedCosmeticIds:Array.isArray(parsed.ownedCosmeticIds)?[...new Set(parsed.ownedCosmeticIds.filter((id):id is string=>typeof id==="string"))]:[],
   equippedOutfitId:typeof parsed.equippedOutfitId==="string"?parsed.equippedOutfitId:null,
   equippedAccessoryId:typeof parsed.equippedAccessoryId==="string"?parsed.equippedAccessoryId:null,
   giftInventory:parsed.giftInventory&&typeof parsed.giftInventory==="object"&&!Array.isArray(parsed.giftInventory)?Object.fromEntries(Object.entries(parsed.giftInventory).filter((entry):entry is [string,number]=>typeof entry[0]==="string"&&Number.isInteger(entry[1])&&Number(entry[1])>0)):{},
   weekKey:typeof parsed.weekKey==="string"?parsed.weekKey:base.weekKey,
   weekNewWords:Number.isFinite(parsed.weekNewWords)?Math.max(0,Number(parsed.weekNewWords)):0,
   weekReviewedIds:Array.isArray(parsed.weekReviewedIds)?[...new Set(parsed.weekReviewedIds.filter((id):id is number=>Number.isInteger(id)&&id>0).map(id=>LEGACY_ID_MAP[id]??id))]:[],
   weekListeningCorrect:Number.isFinite(parsed.weekListeningCorrect)?Math.max(0,Number(parsed.weekListeningCorrect)):0,
   weekGrammarCorrect:Number.isFinite(parsed.weekGrammarCorrect)?Math.max(0,Number(parsed.weekGrammarCorrect)):0,
   weeklyClaimedQuestIds:Array.isArray(parsed.weeklyClaimedQuestIds)?[...new Set(parsed.weeklyClaimedQuestIds.filter((id):id is string=>typeof id==="string"))]:[]
  };
  if(value.todayDate!==todayKey()){
   value.todayCount=0;
   value.todayReviewCount=0;
   value.todayReviewedIds=[];
   value.todayListeningCorrect=0;
   value.todayGrammarCorrect=0;
   value.claimedQuestIds=[];
   value.todayDate=todayKey();
  }
  if(value.weekKey!==getWeekKey()){
   value.weekKey=getWeekKey();
   value.weekNewWords=0;
   value.weekReviewedIds=[];
   value.weekListeningCorrect=0;
   value.weekGrammarCorrect=0;
   value.weeklyClaimedQuestIds=[];
  }
  return value;
 } catch{return defaults();}
}

export function markStudyActivity(progress:GameProgress,now=new Date()):GameProgress {
 const today=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
 if(progress.lastStudyDate===today)return progress;
 let nextStreak=1;
 if(progress.lastStudyDate){
  const [year,month,day]=progress.lastStudyDate.split("-").map(Number);
  const previous=new Date(year,month-1,day,12);
  const current=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);
  const gap=Math.round((current.getTime()-previous.getTime())/86_400_000);
  if(gap===1)nextStreak=Math.max(1,progress.streak+1);
  else if(gap>1&&gap<=3){
   let restOnly=true;
   for(let offset=1;offset<gap;offset+=1){
    const skipped=new Date(year,month-1,day+offset,12);
    if(!progress.restDays.includes(skipped.getDay())){restOnly=false;break;}
   }
   nextStreak=restOnly?Math.max(1,progress.streak+1):1;
  }
 }
 return {...progress,streak:nextStreak,lastStudyDate:today};
}
export function recordCharacterWritingEvent(progress:GameProgress,character:string,event:"attempt"|"mistake"|"complete",strokeNumber?:number,now=new Date()):GameProgress {
 if(!character||Array.from(character).length!==1)return progress;
 const current=progress.writingCharacterStats[character]??{attempts:0,completions:0,mistakes:0,strokeMistakes:{},lastPracticedAt:""};
 const next:CharacterWritingStat={...current,lastPracticedAt:now.toISOString(),strokeMistakes:{...current.strokeMistakes}};
 if(event==="attempt")next.attempts+=1;
 if(event==="complete")next.completions+=1;
 if(event==="mistake"){
  next.mistakes+=1;
  if(Number.isInteger(strokeNumber)&&Number(strokeNumber)>0&&Number(strokeNumber)<=40){
   const key=String(strokeNumber);
   next.strokeMistakes[key]=(next.strokeMistakes[key]??0)+1;
  }
 }
 return {...progress,writingCharacterStats:{...progress.writingCharacterStats,[character]:next}};
}
export function saveProgress(progress:GameProgress):void { try{storage()?.setItem(STORAGE_KEY,JSON.stringify(progress));}catch{/* Browser storage can be unavailable or full. */} }

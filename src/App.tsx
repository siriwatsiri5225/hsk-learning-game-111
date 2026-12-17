import {useEffect,useMemo,useRef,useState} from "react";
import {BookOpen,Brain,CalendarDays,Check,ChevronRight,Clock3,Compass,GraduationCap,Headphones,Heart,House,Search,Sparkles,Star,Store,UserRound,Volume2,X} from "lucide-react";
import {vocabulary} from "./data/vocabulary";
import QuizGame from "./components/QuizGame";
import GrammarStudy from "./components/GrammarStudy";
import StoryPlayer from "./components/StoryPlayer";
import CharacterInteraction from "./components/CharacterInteraction";
import DailyQuestBoard, {type QuestTarget} from "./components/DailyQuestBoard";
import WeeklyQuestBoard from "./components/WeeklyQuestBoard";
import AcademyLife, {type AcademyItem} from "./components/AcademyLife";
import VocabularyStudio from "./components/VocabularyStudio";
import {getWeekKey,loadProgress,markStudyActivity,saveProgress,type GameProgress} from "./utils/storage";
import {createReview,isDueForReview,loadReviews,saveReviews,updateReview,type WordReview,type ReviewStatus,type ReviewState} from "./utils/review";
type Page="home"|"learn"|"practice"|"story"|"academy"|"profile";
type LearningPath="hsk"|"category"|"situation";
type PracticeMode="recognition"|"listening"|"grammar";
const reviewStateLabels:Record<ReviewState|"new",string>={new:"คำใหม่",learning:"กำลังเรียน",reviewing:"กำลังทบทวน",known:"รู้แล้ว",mastered:"เชี่ยวชาญ"};
const nav=[{id:"home" as const,label:"หน้าหลัก",en:"HOME",icon:House},{id:"learn" as const,label:"เรียน",en:"LEARN",icon:BookOpen},{id:"practice" as const,label:"ฝึกฝน",en:"PRACTICE",icon:Brain},{id:"story" as const,label:"เนื้อเรื่อง",en:"STORY",icon:Heart},{id:"academy" as const,label:"ชีวิตในรั้ว",en:"CAMPUS LIFE",icon:Store},{id:"profile" as const,label:"โปรไฟล์",en:"PROFILE",icon:UserRound}];
const cast=[
 {id:"lin",name:"หลิน",roman:"LIN",role:"THE GENTLE HEART",type:"Angel",color:"rose",age:19,major:"ภาษาจีนและวัฒนธรรม",appearance:"ผมยาวสีชมพูหม่น ดวงตาสีน้ำตาลกุหลาบ และมักสวมเครื่องประดับชิ้นเล็ก ๆ ที่ดูเรียบง่าย",intro:"ยินดีที่ได้รู้จักนะ... ถ้ามีอะไรไม่เข้าใจ ถามฉันได้เสมอ",detail:"อ่อนโยน สุภาพ ใจดี และขี้อาย เธอมักสังเกตเห็นคนที่กำลังรู้สึกโดดเดี่ยว",habit:"พกสมุดคำศัพท์เล่มเล็กและจดคำที่คนอื่นพูดผิดบ่อย ๆ เพื่อหาวิธีอธิบายให้ง่ายขึ้น",voice:"เสียงนุ่ม พูดช้าและชัดเจน มักเว้นจังหวะก่อนตอบ",secret:"เธอรู้จักชื่อทุนการศึกษาของคุณก่อนวันที่คุณเดินทางมาถึง แต่ยังไม่ยอมบอกว่าได้ยินมาจากใคร"},
 {id:"meiling",name:"เหม่ยหลิง",roman:"MEI LING",role:"THE CLEVER QUEEN",type:"Queen · Tsundere",color:"gold",age:20,major:"เศรษฐศาสตร์และการค้าระหว่างประเทศ",appearance:"ผมยาวสีดำอมม่วง ดวงตาสีอำพัน ท่าทางสง่างาม และชอบติดเครื่องประดับสีทอง",intro:"อย่าเข้าใจผิดนะ ฉันแค่ไม่อยากให้คนในคลาสตามไม่ทันก็เท่านั้น",detail:"มั่นใจ ฉลาด ช่างสังเกต ชอบเอาชนะ และไม่ยอมเผยความห่วงใยตรง ๆ",habit:"จดโน้ตเป็นระเบียบด้วยปากกาสีแดง และมักแก้ประโยคภาษาจีนของเพื่อนอย่างละเอียด",voice:"น้ำเสียงมั่นใจ พูดเร็วเมื่อกำลังโต้เถียง แต่จะเบาลงเมื่อเป็นห่วงใคร",secret:"เธอกดดันตัวเองเรื่องผลการเรียนมากกว่าที่คนรอบตัวคิด และไม่อยากให้ใครเห็นด้านที่ไม่มั่นใจ"},
 {id:"yuqi",name:"อวี้ฉี",roman:"YUQI",role:"THE SUNSHINE",type:"Genki",color:"mint",age:19,major:"การจัดการการท่องเที่ยว",appearance:"ผมสีน้ำตาลแดงรวบเป็นช่อเล็ก ๆ ดวงตาสีเขียวสดใส และมักเลือกเสื้อผ้าสีสว่าง",intro:"เฮ้! นายเป็นนักเรียนใหม่ใช่ไหม ไปกินข้าวด้วยกันไหม!",detail:"ร่าเริง เข้าสังคมเก่ง ชอบชวนเพื่อนทำกิจกรรม และทำให้บรรยากาศไม่เงียบ",habit:"ถ่ายรูปอาหารและมุมโปรดในมหาวิทยาลัย เก็บเป็นอัลบั้มประจำเทอม",voice:"พูดเร็ว สดใส มีพลัง และชอบลงท้ายประโยคด้วยเสียงสูง",secret:"เธอพยายามทำให้ทุกคนยิ้ม เพราะไม่อยากกลับไปอยู่ในช่วงเวลาที่รู้สึกว่าไม่มีใคร"},
 {id:"chen",name:"เฉิน",roman:"CHEN",role:"THE QUIET MIND",type:"Kuudere",color:"blue",age:20,major:"วิทยาการคอมพิวเตอร์",appearance:"ผมสีน้ำเงินเข้มเกือบดำ ดวงตาสีฟ้าเทา สีหน้าเรียบเฉย และแต่งตัวโทนเข้ม",intro:"ถ้าอ่านประกาศไม่เข้าใจ ส่งมาให้ฉันดูได้",detail:"สุขุม ลึกลับ เก่งวิชาการ ช่างสังเกต และพูดเท่าที่จำเป็น",habit:"ชอบนั่งมุมเดิมในห้องสมุดและเก็บบันทึกสิ่งผิดปกติที่คนอื่นมองข้าม",voice:"เสียงทุ้มและนิ่ง พูดสั้น ๆ แต่เลือกคำแม่นยำ",secret:"เขาเคยพบหนังสือปริศนาในห้องสมุดมาก่อน และกำลังตามหาความเชื่อมโยงบางอย่าง"},
 {id:"kai",name:"ไค",roman:"KAI",role:"THE LITTLE DEVIL",type:"Teasing",color:"violet",age:20,major:"สื่อดิจิทัลและการออกแบบ",appearance:"ผมสีม่วงเข้มยุ่งเล็กน้อย ดวงตาสีม่วงอมทอง รอยยิ้มเจ้าเล่ห์ และชอบแต่งตัวมีลูกเล่น",intro:"เด็กใหม่เหรอ? งั้นขอทดสอบภาษาจีนหน่อยสิ ล้อเล่นน่า",detail:"ฉลาด เจ้าเล่ห์ มีไหวพริบ ชอบหยอกคน แต่มีด้านจริงจังที่ไม่ค่อยให้ใครเห็น",habit:"จำทางลัดในมหาวิทยาลัยได้แทบทุกเส้นทาง และชอบตั้งชื่อเล่นให้เพื่อน",voice:"น้ำเสียงขี้เล่น มักพูดแซวและทิ้งท้ายด้วยมุกกวน ๆ",secret:"เหตุผลที่เขาย้ายมาอยู่หอพักนี้ในเทอมนี้ยังเป็นเรื่องที่ไม่มีใครรู้"}
];const topicLabels:Record<string,string>={family:"ครอบครัว",emotion:"ความรู้สึก",time:"เวลา",number:"ตัวเลข",travel:"การเดินทาง",work:"การทำงาน",shopping:"ซื้อของ",daily:"ชีวิตประจำวัน",weather:"สภาพอากาศ",school:"การเรียน",food:"อาหาร",place:"สถานที่",health:"สุขภาพ",grammar:"ไวยากรณ์",culture:"วัฒนธรรม",tech:"เทคโนโลยี",media:"สื่อและบันเทิง",business:"ธุรกิจ",society:"สังคม",nature:"ธรรมชาติ"};
const situationTopics=[{id:"intro",label:"แนะนำตัวและทำความรู้จัก",tags:["family","society","emotion","school"]},{id:"campus",label:"ชีวิตในมหาวิทยาลัย",tags:["school","daily","time","place","tech"]},{id:"food",label:"กินข้าวและสั่งอาหาร",tags:["food","shopping","number"]},{id:"shopping",label:"ซื้อของและจ่ายเงิน",tags:["shopping","number","food"]},{id:"travel",label:"เดินทางในเมือง",tags:["travel","place","time","number"]},{id:"health",label:"สุขภาพและอากาศ",tags:["health","weather","daily"]},{id:"friends",label:"คุยกับเพื่อน",tags:["emotion","family","society","grammar"]},{id:"everyday",label:"กิจวัตรประจำวัน",tags:["daily","time","food","school"]}];
function loadStoryRelationships():Record<string,number>{try{const raw=window.localStorage.getItem("love-language-academy-story-v1");if(!raw)return{};const parsed=JSON.parse(raw) as {relationships?:Record<string,unknown>};const result:Record<string,number>={};for(const id of ["lin","meiling","yuqi","chen","kai"]){const value=parsed.relationships?.[id];result[id]=typeof value==="number"&&Number.isFinite(value)?Math.max(0,Math.min(10,value)):0;}return result;}catch{return{};}}

function App(){
 const[page,setPage]=useState<Page>("home"),[path,setPath]=useState<LearningPath>("hsk"),[pathTopic,setPathTopic]=useState("all"),[wordId,setWordId]=useState(vocabulary[0]?.id??1001),[revealed,setRevealed]=useState(false),[query,setQuery]=useState(""),[progress,setProgress]=useState<GameProgress>(loadProgress),[reviews,setReviews]=useState<Record<number,WordReview>>(loadReviews),[reviewQueue,setReviewQueue]=useState<number[]>([]),[reviewMode,setReviewMode]=useState(false),[backlogQueue,setBacklogQueue]=useState<number[]>([]),[backlogMode,setBacklogMode]=useState(false),[selectedCharacter,setSelectedCharacter]=useState<string|null>(null),[relationshipScores,setRelationshipScores]=useState<Record<string,number>>(loadStoryRelationships),[practiceMode,setPracticeMode]=useState<PracticeMode>("recognition"),[toast,setToast]=useState(""),[pendingStudyIds,setPendingStudyIds]=useState<number[]|null>(null);
 const questClaimLock=useRef(new Set<string>());
 const academyActionLock=useRef(new Set<string>());
 const learned=new Set(progress.learnedIds);
 const currentWeekday=new Date().getDay();
 const isRestDay=progress.restDays.includes(currentWeekday);
 const dueWords=useMemo(()=>Object.values(reviews).filter(isDueForReview),[reviews]);
 const pathOptions=path==="category"?[{id:"all",label:"ทุกหมวด"},...Object.entries(topicLabels).map(([id,label])=>({id,label}))]:path==="situation"?[{id:"all",label:"ทุกสถานการณ์"},...situationTopics.map(({id,label})=>({id,label}))]:[];
 const pathVocabulary=useMemo(()=>{if(path==="category"&&pathTopic!=="all")return vocabulary.filter(item=>item.tags.includes(pathTopic));if(path==="situation"&&pathTopic!=="all"){const selected=situationTopics.find(item=>item.id===pathTopic);return selected?vocabulary.filter(item=>item.tags.some(tag=>selected.tags.includes(tag))):vocabulary;}return vocabulary;},[path,pathTopic]);
 const filteredWords=useMemo(()=>pathVocabulary.filter(item=>[item.hanzi,item.pinyin,item.meaning,item.category,item.partOfSpeech].some(value=>value.toLowerCase().includes(query.toLowerCase()))),[pathVocabulary,query]);
 const word=filteredWords.find(item=>item.id===wordId)??pathVocabulary[0]??vocabulary[0];
 const wordState:ReviewState|"new"=reviews[word.id]?.state??(progress.backlogIds.includes(word.id)?"learning":"new");
 const level=Math.floor(progress.exp/100)+1,expInLevel=progress.exp%100;
 useEffect(()=>saveProgress(progress),[progress]);useEffect(()=>saveReviews(reviews),[reviews]);useEffect(()=>{if(selectedCharacter)setRelationshipScores(loadStoryRelationships());},[selectedCharacter]);
 useEffect(()=>{const resetDaily=()=>{const date=new Date();const key=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;const week=getWeekKey(date);setProgress(old=>{let next=old;if(old.todayDate!==key)next={...next,todayDate:key,todayCount:0,todayReviewCount:0,todayReviewedIds:[],todayListeningCorrect:0,todayGrammarCorrect:0,claimedQuestIds:[]};if(old.weekKey!==week)next={...next,weekKey:week,weekNewWords:0,weekReviewedIds:[],weekListeningCorrect:0,weekGrammarCorrect:0,weeklyClaimedQuestIds:[]};return next;});};window.addEventListener("focus",resetDaily);const interval=window.setInterval(resetDaily,60_000);return()=>{window.removeEventListener("focus",resetDaily);window.clearInterval(interval);};},[]);
 useEffect(()=>{if(!toast)return;const timer=window.setTimeout(()=>setToast(""),2600);return()=>window.clearTimeout(timer);},[toast]);
 function notify(message:string){setToast(message);}
 function updateStoryRelationship(id:string,amount=1):void {
 const current=loadStoryRelationships();
 const nextScore=Math.min(10,(current[id]??0)+amount);
 try {
  const raw=window.localStorage.getItem("love-language-academy-story-v1");
  const parsed=(raw?JSON.parse(raw):{}) as {relationships?:Record<string,number>;[key:string]:unknown};
  const relationships=parsed.relationships&&typeof parsed.relationships==="object"?{...parsed.relationships}:{};
  relationships[id]=nextScore;
  parsed.relationships=relationships;
  if(!Number.isInteger(parsed.sceneIndex))parsed.sceneIndex=0;
  if(!Number.isInteger(parsed.lineIndex))parsed.lineIndex=0;
  if(!parsed.choices||typeof parsed.choices!=="object")parsed.choices={};
  if(typeof parsed.completed!=="boolean")parsed.completed=false;
  window.localStorage.setItem("love-language-academy-story-v1",JSON.stringify(parsed));
 } catch { /* Keep the interaction available even if storage is unavailable. */ }
 setRelationshipScores(old=>({...old,[id]:nextScore}));
 window.dispatchEvent(new CustomEvent("love-language-relationship-update",{detail:{id,score:nextScore}}));
} function setWord(id:number){setWordId(id);setRevealed(false);}
 function moveWord(delta:number){const source=reviewMode?reviewQueue.map(id=>vocabulary.find(item=>item.id===id)).filter((item):item is typeof vocabulary[number]=>Boolean(item)):backlogMode?backlogQueue.map(id=>vocabulary.find(item=>item.id===id)).filter((item):item is typeof vocabulary[number]=>Boolean(item)):filteredWords.length?filteredWords:pathVocabulary;if(!source.length)return;const at=source.findIndex(item=>item.id===word.id);const next=((at<0?0:at)+delta+source.length)%source.length;setWord(source[next].id);}
 function rateWord(status:ReviewStatus){
  const updated=updateReview(reviews[word.id]??createReview(word.id),status);
  setReviews(old=>({...old,[word.id]:updated}));
  setProgress(old=>{
   const active=markStudyActivity(old);
   if(status==="again")return active;
   const alreadyLearned=active.learnedIds.includes(word.id);
   return {...active,learnedIds:alreadyLearned?active.learnedIds:[...active.learnedIds,word.id],backlogIds:active.backlogIds.filter(id=>id!==word.id),exp:alreadyLearned?active.exp:active.exp+10,todayCount:alreadyLearned?active.todayCount:active.todayCount+1};
  });
  if(reviewMode){
   const remaining=reviewQueue.filter(id=>id!==word.id);
   setReviewQueue(remaining);
   if(remaining.length){setWord(remaining[0]);notify(`บันทึกแล้ว · เหลืออีก ${remaining.length} คำ`);}
   else{setReviewMode(false);notify("ทบทวนครบทุกคำในรอบนี้แล้ว");}
  }else if(backlogMode){
   const remaining=backlogQueue.filter(id=>id!==word.id);
   setBacklogQueue(remaining);
   if(remaining.length){setWord(remaining[0]);notify(`บันทึกแล้ว · เหลืออีก ${remaining.length} คำที่ค้างไว้`);}
   else{setBacklogMode(false);notify("จบคิวคำที่ค้างไว้แล้ว");}
  }else{notify(status==="again"?"บันทึกไว้ทบทวนอีกครั้งแล้ว":"บันทึกความคืบหน้าแล้ว");moveWord(1);}
 }
 function startReview(){
  const queue=dueWords.map(item=>item.wordId);
  if(!queue.length)return;
  setPath("hsk");setPathTopic("all");setQuery("");
  setBacklogMode(false);setBacklogQueue([]);
  setReviewQueue(queue);setReviewMode(true);setRevealed(false);setWord(queue[0]);setPendingStudyIds(queue);setPage("learn");
  notify(`เริ่มรอบทบทวน ${queue.length} คำ`);
 }
 function exitReview(){setReviewMode(false);setReviewQueue([]);notify("ออกจากโหมดทบทวนแล้ว");}
 function startBacklog(){
  const queue=progress.backlogIds;
  if(!queue.length)return;
  setPath("hsk");setPathTopic("all");setQuery("");
  setReviewMode(false);setReviewQueue([]);
  setBacklogQueue(queue);setBacklogMode(true);setRevealed(false);setWord(queue[0]);setPendingStudyIds(queue);setPage("learn");
  notify(`เรียนต่อจากคำที่ค้างไว้ ${queue.length} คำ`);
 }
 function exitBacklog(){setBacklogMode(false);setBacklogQueue([]);notify("ออกจากคิวเรียนต่อแล้ว");}
 function toggleReveal(){
  if(!revealed&&!learned.has(word.id))setProgress(old=>({...old,backlogIds:old.backlogIds.includes(word.id)?old.backlogIds:[...old.backlogIds,word.id]}));
  setRevealed(value=>!value);
 }
 function chooseRestDay(day:number){
  setProgress(old=>old.restDays.includes(day)?old:{...old,restDays:[...old.restDays.slice(-1),day].sort((a,b)=>a-b)});
 }
 function handleQuizComplete(correct:number,total:number,mode:PracticeMode){setProgress(old=>{const active=markStudyActivity(old);return {...active,correct:active.correct+correct,attempts:active.attempts+total,listeningCorrect:active.listeningCorrect+(mode==="listening"?correct:0),listeningAttempts:active.listeningAttempts+(mode==="listening"?total:0),todayListeningCorrect:active.todayListeningCorrect+(mode==="listening"?correct:0),weekListeningCorrect:active.weekListeningCorrect+(mode==="listening"?correct:0),exp:active.exp+correct*5};});notify(`ทำแบบทดสอบเสร็จแล้ว +${correct*5} EXP`);}
 function handleGrammarComplete(correct:number,total:number){setProgress(old=>{const active=markStudyActivity(old);return {...active,grammarCorrect:active.grammarCorrect+correct,grammarAttempts:active.grammarAttempts+total,todayGrammarCorrect:active.todayGrammarCorrect+correct,weekGrammarCorrect:active.weekGrammarCorrect+correct,exp:active.exp+correct*5};});notify(`ทำแบบฝึกไวยากรณ์เสร็จแล้ว +${correct*5} EXP`);}
 function handleStoryComplete(exp:number){setProgress(old=>({...old,exp:old.exp+exp}));notify(`ผ่านบทที่ 1 แล้ว +${exp} EXP`);}
 function claimWeeklyQuest(questId:string,exp:number,coins:number,characterId:string){
  const lockKey=progress.weekKey+":"+questId;
  if(progress.weeklyClaimedQuestIds.includes(questId)||questClaimLock.current.has(lockKey))return;
  questClaimLock.current.add(lockKey);
  setProgress(old=>old.weeklyClaimedQuestIds.includes(questId)?old:{...old,weeklyClaimedQuestIds:[...old.weeklyClaimedQuestIds,questId],exp:old.exp+exp,coins:old.coins+coins});
  updateStoryRelationship(characterId);
  const person=cast.find(item=>item.id===characterId);
  notify(`รับภารกิจสัปดาห์แล้ว +${exp} EXP · +${coins} เหรียญ · ความสัมพันธ์กับ${person?.name??"ตัวละคร"} +1`);
 }
 function claimDailyQuest(questId:string,exp:number,coins:number,characterId:string){
  const lockKey=progress.todayDate+":"+questId;
  if(progress.claimedQuestIds.includes(questId)||questClaimLock.current.has(lockKey))return;
  questClaimLock.current.add(lockKey);
  setProgress(old=>old.claimedQuestIds.includes(questId)?old:{...old,claimedQuestIds:[...old.claimedQuestIds,questId],exp:old.exp+exp,coins:old.coins+coins});
  updateStoryRelationship(characterId);
  const person=cast.find(item=>item.id===characterId);
  notify(`รับรางวัลแล้ว +${exp} EXP · +${coins} เหรียญ · ความสัมพันธ์กับ${person?.name??"ตัวละคร"} +1`);
 }
 function handleQuestNavigation(target:QuestTarget){
  if(target==="learn"){setPage("learn");return;}
  if(target==="review"){
   if(dueWords.length){startReview();return;}
   setPage("learn");notify("ยังไม่มีคำที่ถึงกำหนดทบทวน เลือกคำที่เคยเรียนแล้วจากคลังเพื่อฝึกซ้ำได้เลย");return;
  }
  setPracticeMode(target==="listening"?"listening":"grammar");
  setPage("practice");
 }
 function handleAcademyPurchase(item:AcademyItem){
  const lockKey="purchase:"+item.id;
  if(academyActionLock.current.has(lockKey))return;
  if(progress.coins<item.price){notify("เหรียญยังไม่พอ ทำภารกิจประจำวันเพื่อสะสมเพิ่มได้นะ");return;}
  if(item.kind!=="gift"&&progress.ownedCosmeticIds.includes(item.id)){notify("คุณเป็นเจ้าของไอเทมนี้แล้ว");return;}
  academyActionLock.current.add(lockKey);
  window.setTimeout(()=>academyActionLock.current.delete(lockKey),350);
  setProgress(old=>{
   if(old.coins<item.price||(item.kind!=="gift"&&old.ownedCosmeticIds.includes(item.id)))return old;
   if(item.kind==="gift")return {...old,coins:old.coins-item.price,giftInventory:{...old.giftInventory,[item.id]:(old.giftInventory[item.id]??0)+1}};
   return {...old,coins:old.coins-item.price,ownedCosmeticIds:[...old.ownedCosmeticIds,item.id]};
  });
  notify(item.kind==="gift"?`ซื้อ${item.name}แล้ว · เก็บไว้ในกระเป๋าของขวัญ`:`ซื้อ${item.name}แล้ว · ไปเลือกสวมใส่ได้ในตู้เสื้อผ้า`);
 }
 function handleCharacterRouteReward(exp:number,coins:number){setProgress(old=>({...old,exp:old.exp+exp,coins:old.coins+coins}));notify(`จบเส้นทางตัวละครแล้ว +${exp} EXP · +${coins} เหรียญ`);}
 function handleCampusReward(exp:number,coins:number){setProgress(old=>({...old,exp:old.exp+exp,coins:old.coins+coins}));notify(`กิจกรรมมหาวิทยาลัยสำเร็จ +${exp} EXP · +${coins} เหรียญ`);}

 function handleAcademyEquip(slot:"outfit"|"accessory",itemId:string|null){
  if(itemId&&!progress.ownedCosmeticIds.includes(itemId)){notify("ไอเทมนี้ยังไม่ได้อยู่ในคอลเลกชันของคุณ");return;}
  setProgress(old=>slot==="outfit"?{...old,equippedOutfitId:itemId}:{...old,equippedAccessoryId:itemId});
  notify(itemId?"เปลี่ยนสไตล์เรียบร้อยแล้ว":"ถอดไอเทมเรียบร้อยแล้ว");
 }
 function handleAcademyGift(characterId:string,item:AcademyItem,bondAmount:number){
  const lockKey="gift:"+item.id;
  if(academyActionLock.current.has(lockKey))return;
  if(item.kind!=="gift"||(progress.giftInventory[item.id]??0)<1){notify("ของขวัญชิ้นนี้หมดแล้ว");return;}
  academyActionLock.current.add(lockKey);
  window.setTimeout(()=>academyActionLock.current.delete(lockKey),450);
  setProgress(old=>{
   const count=old.giftInventory[item.id]??0;
   if(count<1)return old;
   const giftInventory={...old.giftInventory};
   if(count===1)delete giftInventory[item.id];else giftInventory[item.id]=count-1;
   return {...old,giftInventory};
  });
  updateStoryRelationship(characterId,bondAmount);
  const person=cast.find(entry=>entry.id===characterId);
  notify(`มอบ${item.name}ให้${person?.name??"เพื่อน"}แล้ว · ความสัมพันธ์ +${bondAmount}`);
 }
 function speak(text:string){if(!("speechSynthesis"in window)){notify("เบราว์เซอร์นี้ยังไม่รองรับเสียงอ่าน");return;}window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(text);utterance.lang="zh-CN";utterance.rate=.82;window.speechSynthesis.speak(utterance);}
 const selectedCast=cast.find(person=>person.id===selectedCharacter);const affinity=selectedCast?relationshipScores[selectedCast.id]??0:0;
 return <div className="academy-app">
  <header className="site-header"><button className="brand-lockup" onClick={()=>setPage("home")} aria-label="กลับหน้าหลัก"><span className="brand-seal">恋</span><span><strong>LOVE & LANGUAGE</strong><small>ACADEMY · ZHENGZHOU</small></span></button><div className="header-center"><span className="live-dot"/> YOUR JOURNEY IN CHINA</div><div className="header-user"><span className="header-level">LV. {level}</span><div className="avatar-small">你</div></div></header>
  <div className="academy-layout">
   <aside className="sidebar"><div className="sidebar-caption">YOUR ACADEMY</div>{nav.map(({id,label,en,icon:Icon})=><button key={id} className={page===id?"nav-link active":"nav-link"} onClick={()=>setPage(id)}><Icon size={18}/><span>{label}<small>{en}</small></span>{page===id&&<span className="nav-active-dot"/>}</button>)}<div className="sidebar-divider"/><div className="sidebar-caption">DAILY PROGRESS</div><div className="sidebar-level"><div className="sidebar-level-top"><span>LEVEL {level}</span><b>{progress.exp} EXP</b></div><div className="mini-progress"><span style={{width:`${expInLevel}%`}}/></div><small>{100-expInLevel} EXP to next level</small></div><div className="sidebar-note"><Sparkles size={17}/><span>Small steps,<br/>beautiful growth.</span></div><div className="sidebar-bottom">郑州西亚斯学院<br/><small>Xinzheng · Henan · China</small></div></aside>
   <main className="main-content">
    {page==="home"&&<div className="page-enter">
     <section className="welcome-banner"><div className="welcome-copy"><div className="section-kicker">A NEW CHAPTER BEGINS</div><h1>ทุกการเริ่มต้น<br/><em>มีเรื่องราวรออยู่</em></h1><p>ยินดีต้อนรับสู่ Zhengzhou Sias University<br/>วันนี้เราเริ่มต้นเรียนรู้ไปด้วยกันนะ</p><div className="welcome-actions"><button className="button button-primary" onClick={()=>setPage("learn")}>เริ่มเรียนวันนี้ <ChevronRight size={17}/></button><button className="button button-quiet" onClick={()=>setPage("story")}>สำรวจเรื่องราว <Compass size={16}/></button></div></div><div className="welcome-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="campus-monogram">恋</div><span className="floating-note note-one">你好</span><span className="floating-note note-two">新的开始 ✦</span><span className="banner-stamp">CHAPTER<br/>01</span></div></section>
     <div className="section-heading"><div><div className="section-kicker">YOUR PERSONAL DASHBOARD</div><h2>วันนี้ในรั้วมหาวิทยาลัย</h2></div><span className="date-chip"><CalendarDays size={15}/>{new Date().toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"numeric"})}</span></div>
     <div className="dashboard-grid"><article className="metric-card"><BookOpen className="metric-icon"/><span className="metric-value">{progress.learnedIds.length}</span><span className="metric-label">คำศัพท์ที่เรียนแล้ว</span><div className="metric-foot">จากชุดคำศัพท์ปัจจุบัน</div></article><article className="metric-card"><Star className="metric-icon"/><span className="metric-value">{progress.exp}</span><span className="metric-label">ประสบการณ์สะสม</span><div className="metric-foot">EXP · LEVEL {level}</div></article><article className="metric-card"><Clock3 className="metric-icon"/><span className="metric-value">{progress.todayCount}<i> / {progress.goal}</i></span><span className="metric-label">เป้าหมายวันนี้</span><div className="metric-foot">คำศัพท์ใหม่ที่เรียน</div></article><article className="metric-card"><Headphones className="metric-icon"/><span className="metric-value">{dueWords.length}</span><span className="metric-label">คำที่รอทบทวน</span><div className="metric-foot">รักษาความจำระยะยาว</div></article></div>
     <div className="home-columns"><section className="surface-card daily-card"><div className="card-heading"><div><div className="section-kicker">A LITTLE EVERY DAY</div><h3>เป้าหมายการเรียน</h3></div><GraduationCap className="card-icon"/></div><div className="daily-progress"><div className="daily-progress-number">{Math.min(progress.todayCount,progress.goal)}<span> / {progress.goal} คำ</span></div><div className="daily-ring"><svg viewBox="0 0 90 90"><circle cx="45" cy="45" r="37"/><circle className="ring-value" cx="45" cy="45" r="37" style={{strokeDasharray:232.5,strokeDashoffset:232.5*(1-Math.min(progress.todayCount/progress.goal,1))}}/></svg><strong>{Math.round(Math.min(progress.todayCount/progress.goal,1)*100)}%</strong></div></div><div className="goal-picker">{[5,7,10,15].map(goal=><button key={goal} className={progress.goal===goal?"goal-pill selected":"goal-pill"} onClick={()=>setProgress(old=>({...old,goal}))}>{goal} คำ</button>)}</div><div className="daily-rest-note">{isRestDay?"วันนี้เป็นวันพักของคุณ เป้าหมายคำศัพท์ใหม่พักได้โดยไม่เสียสตรีค":"วันเรียน · วันพักประจำสัปดาห์จะไม่นับเป็นวันที่ขาดเรียน"}</div></section><section className="surface-card mission-card"><div className="card-heading"><div><div className="section-kicker">TODAY'S MISSIONS</div><h3>ภารกิจประจำวัน</h3></div><span className="mission-date">DAILY</span></div><div className="mission-row"><span className="mission-symbol"><BookOpen size={18}/></span><span><b>เรียนรู้คำศัพท์ใหม่</b><small>สะสมความรู้วันละนิด</small></span><strong>{Math.min(progress.todayCount,7)}/7</strong></div><div className="mission-row"><span className="mission-symbol"><Headphones size={18}/></span><span><b>กลับมาทบทวน</b><small>ฝึกจำคำที่เคยเรียน</small></span><strong>{dueWords.length}</strong></div><div className="mission-row"><span className="mission-symbol"><Clock3 size={18}/></span><span><b>คำที่ยังเรียนไม่จบ</b><small>เก็บไว้เรียนต่อได้เสมอ</small></span><strong>{progress.backlogIds.length}</strong></div><button className="text-link" disabled={!progress.backlogIds.length} onClick={startBacklog}>เรียนต่อคำที่ค้างไว้ <ChevronRight size={15}/></button><button className="text-link" disabled={!dueWords.length} onClick={startReview}>ทบทวนคำที่ถึงกำหนด <ChevronRight size={15}/></button></section></div>
     <DailyQuestBoard todayCount={progress.todayCount} dailyGoal={progress.goal} reviewCount={progress.todayReviewCount} listeningCorrect={progress.todayListeningCorrect} grammarCorrect={progress.todayGrammarCorrect} coins={progress.coins} claimedQuestIds={progress.claimedQuestIds} onClaim={claimDailyQuest} onNavigate={handleQuestNavigation}/>
     <WeeklyQuestBoard weekNewWords={progress.weekNewWords} weekReviewCount={progress.weekReviewedIds.length} weekListeningCorrect={progress.weekListeningCorrect} weekGrammarCorrect={progress.weekGrammarCorrect} claimedQuestIds={progress.weeklyClaimedQuestIds} onClaim={claimWeeklyQuest} onNavigate={handleQuestNavigation}/>
     <section className="cast-section"><div className="section-heading"><div><div className="section-kicker">YOUR CAMPUS COMPANIONS</div><h2>คนที่อาจทำให้วันธรรมดาพิเศษขึ้น</h2></div><button className="text-link" onClick={()=>setPage("story")}>ดูตัวละครทั้งหมด <ChevronRight size={15}/></button></div><div className="cast-grid">{cast.slice(0,3).map((person,index)=><button key={person.id} className={`cast-card cast-${person.color}`} onClick={()=>{setSelectedCharacter(person.id);setPage("story");}}><div className="cast-art"><span className="cast-number">0{index+1}</span><img className="cast-portrait" src={`/characters/${person.id}.svg`} alt={`ภาพตัวละคร${person.name}`} loading="lazy"/><span className="cast-glow"/></div><div className="cast-info"><small>{person.role}</small><strong>{person.name}</strong><span>{person.type}</span></div><ChevronRight className="cast-arrow" size={17}/></button>)}</div></section>
    </div>}
    {page==="learn"&&<div className="page-enter"><VocabularyStudio reviews={reviews} launchWordIds={pendingStudyIds} onLaunchConsumed={()=>setPendingStudyIds(null)} onWordRated={(wordId,status)=>{const updated=updateReview(reviews[wordId]??createReview(wordId),status);setReviews(old=>({...old,[wordId]:updated}));setProgress(old=>{const active=markStudyActivity(old);const alreadyLearned=active.learnedIds.includes(wordId);const alreadyReviewed=active.todayReviewedIds.includes(wordId);const todayReviewedIds=alreadyLearned&&!alreadyReviewed?[...active.todayReviewedIds,wordId]:active.todayReviewedIds;const reviewedToday=todayReviewedIds.length;const alreadyWeekReviewed=active.weekReviewedIds.includes(wordId);const weekReviewedIds=alreadyLearned&&!alreadyWeekReviewed?[...active.weekReviewedIds,wordId]:active.weekReviewedIds;if(status==="again")return {...active,todayReviewCount:reviewedToday,todayReviewedIds,weekReviewedIds};return {...active,learnedIds:alreadyLearned?active.learnedIds:[...active.learnedIds,wordId],backlogIds:active.backlogIds.filter(id=>id!==wordId),exp:alreadyLearned?active.exp:active.exp+10,todayCount:alreadyLearned?active.todayCount:active.todayCount+1,weekNewWords:alreadyLearned?active.weekNewWords:active.weekNewWords+1,todayReviewCount:reviewedToday,todayReviewedIds,weekReviewedIds};});}}/></div>}{page==="practice"&&<div className="page-enter"><div className="page-title-row"><div><div className="section-kicker">PRACTICE MAKES PROGRESS</div><h1>ฝึกฝน<span>และทบทวน</span></h1><p>ใช้ความรู้ที่เรียนมาให้กลายเป็นทักษะที่หยิบใช้ได้จริง</p></div><div className="learn-seal">练</div></div><div className="practice-mode-picker"><button className={practiceMode==="recognition"?"practice-mode active":"practice-mode"} onClick={()=>setPracticeMode("recognition")}><BookOpen size={16}/><span><b>จำคำศัพท์</b><small>เห็นอักษรจีนแล้วเลือกความหมาย</small></span></button><button className={practiceMode==="listening"?"practice-mode active":"practice-mode"} onClick={()=>setPracticeMode("listening")}><Headphones size={16}/><span><b>ฝึกฟัง</b><small>ฟังเสียงจีนแล้วเลือกความหมาย</small></span></button><button className={practiceMode==="grammar"?"practice-mode active":"practice-mode"} onClick={()=>setPracticeMode("grammar")}><GraduationCap size={16}/><span><b>ไวยากรณ์</b><small>เรียนรูปประโยคและทำแบบฝึก</small></span></button></div>{practiceMode==="grammar"?<div className="grammar-practice-shell"><GrammarStudy onComplete={handleGrammarComplete}/></div>:<div className="practice-grid"><article className="practice-intro"><Brain size={25}/><div className="section-kicker">{practiceMode==="listening"?"LISTENING CHALLENGE":"VOCABULARY CHALLENGE"}</div><h2>{practiceMode==="listening"?"ฝึกฟังภาษาจีน":"ทดสอบความจำ"}</h2><p>{practiceMode==="listening"?"ฟังเสียงอ่านสังเคราะห์จากเบราว์เซอร์โดยไม่เห็นตัวอักษร แล้วเลือกความหมายให้ถูกต้อง คุณภาพเสียงขึ้นอยู่กับอุปกรณ์และเสียงภาษาจีนที่ติดตั้ง":"ฝึกจับคู่ตัวอักษรจีนกับความหมาย ผ่านแบบทดสอบสั้น ๆ"}</p><span>5 QUESTIONS · HSK 3.0 LEVEL 1</span></article><div className="practice-quiz"><QuizGame key={practiceMode} mode={practiceMode==="listening"?"listening":"recognition"} onComplete={handleQuizComplete}/></div></div>}</div>}
    {page==="story"&&<div className="page-enter"><div className="story-hero"><div className="story-hero-backdrop">郑</div><div className="section-kicker">A STORY BEGINS HERE</div><h1>ชีวิตบทใหม่<br/><em>ในเมืองที่ไม่คุ้นเคย</em></h1><p>บางครั้งคำศัพท์หนึ่งคำ อาจเป็นจุดเริ่มต้นของการรู้จักใครบางคน</p><div className="story-tags"><span>UNIVERSITY LIFE</span><span>FRIENDSHIP</span><span>MYSTERY</span></div></div><div className="section-heading"><div><div className="section-kicker">MAIN STORY · CHAPTER 01</div><h2>บันทึกจากซินเจิ้ง</h2></div><span className="muted-label">7 SCENES · BRANCHING STORY</span></div>{progress.learnedIds.length>=5?<StoryPlayer onComplete={handleStoryComplete}/>:<section className="surface-card story-locked"><div className="story-lock-mark">锁</div><div className="section-kicker">CHAPTER 01 · LOCKED</div><h2>ก่อนเปิดประตูสู่เรื่องราว</h2><p>เรียนรู้และจำคำศัพท์ให้ได้อย่างน้อย 5 คำก่อน แล้วบทแรกของชีวิตมหาวิทยาลัยจะเปิดออก</p><div className="story-unlock-progress"><span><i style={{width:`${Math.min(progress.learnedIds.length/5*100,100)}%`}}/></span><b>{Math.min(progress.learnedIds.length,5)} / 5</b></div><button className="button button-primary" onClick={()=>setPage("learn")}>ไปเรียนคำศัพท์ <ChevronRight size={16}/></button></section>}<div className="section-heading"><div><div className="section-kicker">MEET YOUR COMPANIONS</div><h2>ตัวละครในจักรวาลเดียวกัน</h2></div></div><div className="cast-grid cast-grid-five">{cast.map((person,index)=><button key={person.id} className={`cast-card cast-${person.color}`} onClick={()=>setSelectedCharacter(person.id)}><div className="cast-art"><span className="cast-number">0{index+1}</span><img className="cast-portrait" src={`/characters/${person.id}.svg`} alt={`ภาพตัวละคร${person.name}`} loading="lazy"/><span className="cast-glow"/></div><div className="cast-info"><small>{person.role}</small><strong>{person.name}</strong><span>{person.type}</span></div><ChevronRight className="cast-arrow" size={17}/></button>)}</div>{selectedCast&&<div className="character-overlay" role="dialog" aria-modal="true" aria-label={selectedCast.name}><div className={`character-modal cast-${selectedCast.color}`}><button className="modal-close" onClick={()=>setSelectedCharacter(null)} aria-label="ปิด"><X/></button><div className="character-modal-art"><img className="character-full-portrait" src={`/characters/${selectedCast.id}.svg`} alt={`ภาพตัวละคร${selectedCast.name}`}/></div><div className="section-kicker">{selectedCast.role}</div><h2>{selectedCast.name}</h2><p className="character-intro">{selectedCast.detail}</p><blockquote>“{selectedCast.intro}”</blockquote><div className="character-affinity"><div className="character-affinity-top"><span><small>RELATIONSHIP STATUS</small><b>{affinity>=5?"เริ่มสนิท":affinity>=3?"เพื่อนใหม่":affinity>=1?"เริ่มรู้จัก":"ยังไม่สนิท"}</b></span><strong>{affinity}/10</strong></div><div className="character-affinity-track"><i style={{width:`${affinity*10}%`}}/></div><small className="character-affinity-caption">ความสัมพันธ์เปลี่ยนจากเนื้อเรื่องและการพูดคุยประจำวัน</small></div><CharacterInteraction character={selectedCast} affinity={affinity} todayCount={progress.todayCount} goal={progress.goal} streak={progress.streak} backlogCount={progress.backlogIds.length} onBondChange={()=>updateStoryRelationship(selectedCast.id)} onStudy={()=>{setSelectedCharacter(null);setPage("learn");}}/><div className="character-profile-grid"><div><small>AGE</small><strong>{selectedCast.age} ปี</strong></div><div><small>MAJOR</small><strong>{selectedCast.major}</strong></div><div className="character-profile-wide"><small>รูปลักษณ์</small><p>{selectedCast.appearance}</p></div><div className="character-profile-wide"><small>นิสัยและงานอดิเรก</small><p>{selectedCast.habit}</p></div><div className="character-profile-wide"><small>สไตล์การพูด</small><p>{selectedCast.voice}</p></div><div className={affinity>=5?"character-profile-wide character-secret":"character-profile-wide character-secret character-secret-locked"}><small>{affinity>=5?"ความลับที่เปิดเผยแล้ว":"ความลับ · ยังไม่เปิดเผย"}</small><p>{affinity>=5?selectedCast.secret:"เพิ่มความสัมพันธ์ให้ถึง 5/10 เพื่อให้ตัวละครไว้ใจและเปิดเผยเรื่องนี้"}</p></div></div></div></div>}</div>}
    {page==="profile"&&<div className="page-enter"><div className="page-title-row"><div><div className="section-kicker">YOUR PERSONAL RECORD</div><h1>โปรไฟล์<span>การเรียนรู้</span></h1><p>ดูพัฒนาการและความคืบหน้าของการเดินทางครั้งนี้</p></div><div className="learn-seal">我</div></div><section className="profile-hero surface-card"><div className="profile-avatar">你</div><div><div className="section-kicker">INTERNATIONAL STUDENT</div><h2>นักศึกษาใหม่</h2><p>Zhengzhou Sias University · Year 1</p><span>LEVEL {level} · {progress.exp} EXP</span></div></section><div className="dashboard-grid profile-metrics"><article className="metric-card"><span className="metric-value">{progress.learnedIds.length}</span><span className="metric-label">คำศัพท์ที่เรียนแล้ว</span></article><article className="metric-card"><span className="metric-value">{progress.attempts}</span><span className="metric-label">ข้อที่ทำแบบทดสอบ</span></article><article className="metric-card"><span className="metric-value">{progress.correct}</span><span className="metric-label">ตอบถูก</span></article><article className="metric-card"><span className="metric-value">{progress.attempts?Math.round(progress.correct/progress.attempts*100):0}%</span><span className="metric-label">ความแม่นยำ</span></article></div><section className="surface-card profile-summary"><div className="section-kicker">LEARNING OVERVIEW</div><h3>พัฒนาการของคุณ</h3><div className="profile-bar"><span>Vocabulary</span><div><i style={{width:`${Math.min(progress.learnedIds.length/5400*100,100)}%`}}/></div><b>{progress.learnedIds.length}/5400</b></div><div className="profile-bar"><span>Quiz Accuracy</span><div><i style={{width:`${progress.attempts?progress.correct/progress.attempts*100:0}%`}}/></div><b>{progress.attempts?Math.round(progress.correct/progress.attempts*100):0}%</b></div><div className="profile-bar"><span>Listening</span><div><i style={{width:`${progress.listeningAttempts?progress.listeningCorrect/progress.listeningAttempts*100:0}%`}}/></div><b>{progress.listeningAttempts?Math.round(progress.listeningCorrect/progress.listeningAttempts*100):0}%</b></div><div className="profile-bar"><span>Grammar</span><div><i style={{width:`${progress.grammarAttempts?progress.grammarCorrect/progress.grammarAttempts*100:0}%`}}/></div><b>{progress.grammarAttempts?Math.round(progress.grammarCorrect/progress.grammarAttempts*100):0}%</b></div></section><section className="surface-card rest-days-card"><div className="section-kicker">YOUR WEEKLY RHYTHM</div><h3>กำหนดวันพักประจำสัปดาห์</h3><p>เลือกวันพัก 2 วัน กดวันที่ต้องการเพื่อแทนวันพักเดิม วันพักจะไม่ทำให้สตรีคขาด</p><div className="rest-day-picker">{[{id:0,label:"อา."},{id:1,label:"จ."},{id:2,label:"อ."},{id:3,label:"พ."},{id:4,label:"พฤ."},{id:5,label:"ศ."},{id:6,label:"ส."}].map(day=><button key={day.id} className={progress.restDays.includes(day.id)?"rest-day-pill active":"rest-day-pill"} onClick={()=>chooseRestDay(day.id)}>{day.label}</button>)}</div><div className="streak-summary"><strong>{progress.streak}</strong><span>วันสตรีคต่อเนื่อง · วันพัก 2 วัน/สัปดาห์</span></div></section></div>}
    {page==="academy"&&<AcademyLife coins={progress.coins} ownedCosmeticIds={progress.ownedCosmeticIds} equippedOutfitId={progress.equippedOutfitId} equippedAccessoryId={progress.equippedAccessoryId} giftInventory={progress.giftInventory} relationships={relationshipScores} onPurchase={handleAcademyPurchase} onEquip={handleAcademyEquip} onGift={handleAcademyGift} onBondChange={updateStoryRelationship} onRouteReward={handleCharacterRouteReward} onCampusReward={handleCampusReward} onCampusBond={updateStoryRelationship} onNavigateToLearn={()=>setPage("learn")}/>}
    <footer className="site-footer">LOVE & LANGUAGE ACADEMY <span>·</span> 学习让世界更近</footer>
   </main>
  </div>
  <nav className="mobile-nav">{nav.map(({id,label,icon:Icon})=><button key={id} className={page===id?"active":""} onClick={()=>setPage(id)}><Icon size={19}/><span>{label}</span></button>)}</nav>
  {toast&&<div className="toast-message"><Check size={16}/>{toast}</div>}
 </div>;
}
export default App;

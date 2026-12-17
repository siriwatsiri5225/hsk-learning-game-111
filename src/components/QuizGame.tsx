import { useMemo, useState } from "react";
import { vocabulary } from "../data/vocabulary";
import { createOptions, type QuizOption } from "../utils/quiz";
type Props = { onComplete?: (correct:number,total:number)=>void };
export default function QuizGame({onComplete}:Props) {
 const [questions] = useState(()=>[...vocabulary].sort(()=>Math.random()-.5).slice(0,Math.min(5,vocabulary.length)));
 const [index,setIndex]=useState(0),[selected,setSelected]=useState<string|null>(null),[score,setScore]=useState(0),[finished,setFinished]=useState(false);
 const question=questions[index];
 const options=useMemo<QuizOption[]>(()=>createOptions(question,vocabulary),[question]);
 const chosen=options.find(o=>o.id===selected);
 function answer(id:string){if(selected!==null)return;setSelected(id);if(options.find(o=>o.id===id)?.correct)setScore(s=>s+1);}
 function next(){if(index===questions.length-1){setFinished(true);onComplete?.(score,questions.length);return;}setIndex(i=>i+1);setSelected(null);}
 function restart(){setIndex(0);setSelected(null);setScore(0);setFinished(false);}
 return <section className="quiz-shell">
  <div className="section-kicker">ACADEMY ASSESSMENT</div>
  {finished ? <><div className="quiz-finish-mark">✦</div><h2>บททดสอบจบแล้ว</h2><div className="quiz-score">{score}<span>/{questions.length}</span></div><p>ตอบถูก {score} ข้อ · {Math.round(score/questions.length*100)}%</p><button className="button button-primary" onClick={restart}>ทำอีกครั้ง</button></> :
  <><div className="quiz-meta"><span>QUESTION {index+1}</span><span>{index+1} / {questions.length}</span></div><div className="quiz-progress"><span style={{width:`${(index+1)/questions.length*100}%`}}/></div><h2 className="quiz-question">คำว่า <strong>{question.hanzi}</strong> หมายถึงอะไร?</h2><div className="quiz-pinyin">{question.pinyin}</div><div className="quiz-options">{options.map(o=><button key={o.id} className={selected===null?"quiz-option":o.correct?"quiz-option is-correct":selected===o.id?"quiz-option is-wrong":"quiz-option"} onClick={()=>answer(o.id)} disabled={selected!==null}><span>{o.text}</span><span>{selected!==null&&o.correct?"✓":selected===o.id?"×":""}</span></button>)}</div>{selected!==null&&<div className={chosen?.correct?"quiz-feedback good":"quiz-feedback bad"}>{chosen?.correct?"ยอดเยี่ยม! ถูกต้อง":`ยังไม่ถูก คำตอบคือ “${question.meaning}”`}<button className="button button-primary" onClick={next}>{index===questions.length-1?"ดูผลลัพธ์":"ข้อต่อไป"}</button></div>}</>}
 </section>;
}
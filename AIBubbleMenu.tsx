import {Editor} from '@tiptap/react';import {useState} from 'react';import {AIAction} from '../types';import {Check,X,Sparkles} from 'lucide-react';
const labels:Record<AIAction,string>={improve:'تحسين',proofread:'تدقيق',professional:'صياغة رسمية',shorten:'اختصار',translate:'ترجمة'};
export default function AIBubbleMenu({editor}:{editor:Editor}){
 const [suggestion,setSuggestion]=useState(''),[busy,setBusy]=useState(false);
 const act=async(a:AIAction)=>{const t=editor.state.doc.textBetween(editor.state.selection.from,editor.state.selection.to);if(!t.trim())return;setBusy(true);await new Promise(r=>setTimeout(r,500));let s=t;
 if(a==='improve')s=t.replace(/\\s+/g,' ').trim();
 if(a==='proofread')s=t.replace(/\\bteh\\b/gi,'the').replace(/\\bi\\b/g,'I');
 if(a==='professional')s=`يرجى العلم بأن: ${t}`;
 if(a==='shorten')s=t.split(/[.!؟]/)[0]||t;
 if(a==='translate')s='ميزة الترجمة تحتاج إلى ربط خدمة ذكاء اصطناعي خارجية. النص المحدد: '+t;
 setSuggestion(s);setBusy(false);};
 return <div className="w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-2xl"><div className="mb-2 flex items-center gap-1 text-xs font-bold text-indigo-600"><Sparkles size={14}/> مساعد الكتابة التجريبي</div><div className="flex flex-wrap gap-1">{(Object.keys(labels) as AIAction[]).map(a=><button key={a} disabled={busy} onClick={()=>act(a)} className="rounded-md bg-slate-100 px-2 py-1 text-[11px] hover:bg-indigo-50 disabled:opacity-50">{labels[a]}</button>)}</div>{busy&&<p className="p-2 text-xs text-slate-400">جارٍ تجهيز الاقتراح...</p>}{suggestion&&<div className="mt-2 rounded-lg bg-indigo-50 p-2"><p className="text-xs leading-6">{suggestion}</p><div className="mt-2 flex gap-2"><button onClick={()=>{editor.chain().focus().insertContent(suggestion).run();setSuggestion('')}} className="flex items-center gap-1 rounded bg-indigo-600 px-2 py-1 text-xs text-white"><Check size={13}/> إدراج النص</button><button onClick={()=>setSuggestion('')} className="rounded border bg-white p-1"><X size={13}/></button></div></div>}<p className="mt-2 text-[10px] text-slate-400">الاقتراحات حالياً تجريبية وليست متصلة بنموذج ذكاء اصطناعي.</p></div>;
}

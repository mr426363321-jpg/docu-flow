import {useEffect,useMemo,useState} from 'react';
import {FilePlus, Files, Sparkles, LayoutTemplate, Settings, Presentation, Trash2, FileText, Search} from 'lucide-react';
import {Document} from './types';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import DocumentCanvas from './components/DocumentCanvas';
import PresentationModal from './components/PresentationModal';
import TemplatesModal from './components/TemplatesModal';
import AISettingsModal from './components/AISettingsModal';
import AIReviewDrawer from './components/AIReviewDrawer';

const STORAGE='docu-flow-docs';
export default function App(){
 const [docs,setDocs]=useState<Document[]>(()=>{try{return JSON.parse(localStorage.getItem(STORAGE)||'[]')}catch{return []}});
 const [activeDocId,setActiveDocId]=useState<string|null>(null);
 const [present,setPresent]=useState(false),[templates,setTemplates]=useState(false),[settings,setSettings]=useState(false),[review,setReview]=useState(false);
 const [zoom,setZoom]=useState(100);
 useEffect(()=>localStorage.setItem(STORAGE,JSON.stringify(docs)),[docs]);
 useEffect(()=>{if(!activeDocId&&docs.length)setActiveDocId(docs[0].id)},[docs,activeDocId]);
 const activeDoc=useMemo(()=>docs.find(d=>d.id===activeDocId),[docs,activeDocId]);
 const updateDoc=(id:string,updates:Partial<Document>)=>setDocs(p=>p.map(d=>d.id===id?{...d,...updates,updatedAt:Date.now()}:d));
 const createNewDoc=(content='',title='مستند بدون عنوان',direction:'ltr'|'rtl'='rtl')=>{
  const d:Document={id:crypto.randomUUID(),title,content,direction,updatedAt:Date.now()};
  setDocs(p=>[d,...p]);setActiveDocId(d.id);
 };
 const deleteDoc=(id:string)=>{setDocs(p=>p.filter(d=>d.id!==id));if(activeDocId===id)setActiveDocId(docs.find(d=>d.id!==id)?.id||null)};
 if(!activeDoc) return <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-cairo" dir="rtl"><div className="w-full max-w-lg rounded-3xl bg-white p-10 text-center shadow-xl border border-slate-100"><div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-indigo-50 text-indigo-600"><FileText size={30}/></div><h1 className="text-3xl font-bold text-slate-800">مرحباً بك في DocuFlow</h1><p className="mt-3 text-slate-500">مساحة بسيطة لإنشاء المستندات وتحريرها وتنظيمها.</p><button onClick={()=>createNewDoc()} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"><FilePlus size={18}/> إنشاء أول مستند</button><p className="mt-5 text-xs text-slate-400">تُحفظ مستنداتك محلياً في هذا المتصفح.</p></div></div>;
 return <div className="flex h-screen overflow-hidden bg-slate-50 font-cairo" dir={activeDoc.direction}>
  <Sidebar docs={docs} activeId={activeDoc.id} setActiveId={setActiveDocId} onNew={()=>createNewDoc()} onDelete={deleteDoc}/>
  <section className="flex min-w-0 flex-1 flex-col">
   <TopHeader doc={activeDoc} updateDoc={u=>updateDoc(activeDoc.id,u)} onPresent={()=>setPresent(true)} onOpenTemplates={()=>setTemplates(true)} onOpenSettings={()=>setSettings(true)} onOpenReview={()=>setReview(true)}/>
   <main className="flex-1 overflow-auto px-4 py-7 md:px-8"><div style={{zoom:zoom/100}} className="mx-auto flex justify-center"><DocumentCanvas key={activeDoc.id} doc={activeDoc} updateDoc={u=>updateDoc(activeDoc.id,u)}/></div></main>
   <footer className="flex h-9 shrink-0 items-center justify-between border-t bg-white px-4 text-xs text-slate-500"><span>{activeDoc.content.replace(/<[^>]*>/g,' ').trim().split(/\\s+/).filter(Boolean).length} كلمة · {activeDoc.content.replace(/<[^>]*>/g,'').length} حرف</span><label className="flex items-center gap-2">التكبير <input aria-label="التكبير" type="range" min="75" max="150" value={zoom} onChange={e=>setZoom(+e.target.value)}/><span className="w-10">{zoom}%</span></label></footer>
  </section>
  {present&&<PresentationModal doc={activeDoc} onClose={()=>setPresent(false)}/>}
  {templates&&<TemplatesModal onClose={()=>setTemplates(false)} onCreate={createNewDoc}/>}
  {settings&&<AISettingsModal onClose={()=>setSettings(false)}/>}
  {review&&<AIReviewDrawer doc={activeDoc} onClose={()=>setReview(false)} updateDoc={u=>updateDoc(activeDoc.id,u)}/>}
 </div>;
}

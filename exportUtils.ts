import {Document as DocxDocument, Packer, Paragraph, TextRun, HeadingLevel} from 'docx';
import {saveAs} from 'file-saver';
export async function exportToDocx(content:string, filename:string) {
  const box=document.createElement('div'); box.innerHTML=content;
  const children=Array.from(box.children).map(el=>{
    const text=el.textContent||'';
    if(el.tagName==='H1') return new Paragraph({text,heading:HeadingLevel.HEADING_1});
    if(el.tagName==='H2') return new Paragraph({text,heading:HeadingLevel.HEADING_2});
    if(el.tagName==='H3') return new Paragraph({text,heading:HeadingLevel.HEADING_3});
    return new Paragraph({children:[new TextRun({text,bold:!!el.querySelector('strong,b'),italics:!!el.querySelector('em,i')})]});
  });
  const doc=new DocxDocument({sections:[{properties:{},children}]});
  saveAs(await Packer.toBlob(doc),`${safeName(filename)}.docx`);
}
export function exportToMarkdown(content:string, filename:string) {
  const box=document.createElement('div'); box.innerHTML=content;
  const md=Array.from(box.children).map(el=>{
    const t=el.textContent||'';
    if(el.tagName==='H1') return `# ${t}`;
    if(el.tagName==='H2') return `## ${t}`;
    if(el.tagName==='H3') return `### ${t}`;
    if(el.tagName==='LI') return `- ${t}`;
    return t;
  }).join('\\n\\n');
  saveAs(new Blob([md],{type:'text/markdown;charset=utf-8'}),`${safeName(filename)}.md`);
}
function safeName(s:string){return s.trim().replace(/[\\\\/:*?"<>|]+/g,'-')||'document';}

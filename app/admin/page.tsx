 "use client";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, LogIn, LogOut, Save, UploadCloud } from "lucide-react";
import { defaultContent, type SiteContent } from "@/lib/content";
import { getSupabase } from "@/lib/supabase";

export default function AdminPage() {
  const [content,setContent] = useState<SiteContent>(defaultContent);
  const [session,setSession] = useState(false);
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [message,setMessage] = useState("Connect Supabase to enable secure editing.");
  const [busy,setBusy] = useState(false);
  const [json,setJson] = useState(JSON.stringify(defaultContent,null,2));
  const supabase = getSupabase();
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({data})=>setSession(!!data.session));
    supabase.from("portfolio_content").select("content").eq("id","main").maybeSingle().then(({data})=>{
      if(data?.content){setContent(data.content as SiteContent);setJson(JSON.stringify(data.content,null,2));}
    });
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,s)=>setSession(!!s));
    return ()=>subscription.unsubscribe();
  }, []);
  async function login(e:React.FormEvent){e.preventDefault();if(!supabase){setMessage("Add your Supabase URL and anon key to .env.local first.");return;}setBusy(true);const {error}=await supabase.auth.signInWithPassword({email,password});setMessage(error?.message||"Signed in.");setBusy(false);}
  async function save(){if(!supabase){setMessage("Supabase is not configured.");return;}let parsed:SiteContent;try{parsed=JSON.parse(json) as SiteContent;}catch{setMessage("The JSON has a syntax error. Fix it before saving.");return;}setBusy(true);const {error}=await supabase.from("portfolio_content").upsert({id:"main",content:parsed,updated_at:new Date().toISOString()});if(error)setMessage(error.message);else{setContent(parsed);setMessage("Saved. Your public portfolio now uses the updated content.");}setBusy(false);}
  async function upload(e:React.ChangeEvent<HTMLInputElement>){const file=e.target.files?.[0];if(!file||!supabase)return;setBusy(true);const ext=file.name.split(".").pop()||"jpg";const path=`portfolio/${Date.now()}.${ext}`;const {error}=await supabase.storage.from("portfolio-media").upload(path,file,{upsert:true});if(error){setMessage(error.message);setBusy(false);return;}const {data}=supabase.storage.from("portfolio-media").getPublicUrl(path);try{const parsed=JSON.parse(json) as SiteContent;parsed.portrait=data.publicUrl;const next=JSON.stringify(parsed,null,2);setJson(next);setMessage("Portrait uploaded. Save changes to publish it.");}catch{setMessage("Image uploaded. Fix the JSON and add its public URL to portrait.");}setBusy(false);}
  async function logout(){await supabase?.auth.signOut();setSession(false);}
  return <main className="admin-page"><header className="admin-header"><a href="/" className="wordmark">DP<span>.</span></a><a href="/" className="admin-back"><ArrowLeft size={15}/> View portfolio</a></header>
    <div className="admin-shell"><span className="section-number">PRIVATE AREA / CONTENT MANAGEMENT</span><h1>Portfolio<br/><em>control room.</em></h1><p className="admin-lead">Update the information, projects, links, and visual assets shown on your public portfolio.</p>
      {!supabase && <div className="setup-warning"><b>Setup required</b><p>This project is ready for Supabase, but the database connection has not been configured yet. Follow the README setup guide, then add your environment variables and restart the dev server.</p></div>}
      {!session ? <form className="login-panel" onSubmit={login}><h2>Admin sign in</h2><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="Your admin email"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Supabase Auth password"/></label><button className="button button-dark" disabled={busy}><LogIn size={16}/> {busy?"Signing in…":"Sign in securely"}</button><p className="form-message">{message}</p></form> :
      <div className="editor-panel"><div className="editor-top"><div><h2>Site content</h2><p>Full control of the public portfolio data.</p></div><button className="button button-outline" onClick={logout}><LogOut size={15}/> Sign out</button></div>
        <div className="editor-tools"><label className="upload-button"><UploadCloud size={16}/> Upload profile photo<input type="file" accept="image/*" onChange={upload}/></label><button className="button button-outline" onClick={()=>setJson(JSON.stringify(defaultContent,null,2))}>Restore starter content</button></div>
        <label className="json-label">CONTENT JSON <span>Edit any field, section, project, skill, or link below.</span></label><textarea className="json-editor" spellCheck={false} value={json} onChange={e=>setJson(e.target.value)}/>
        <div className="editor-footer"><p className="form-message">{message}</p><button className="button button-dark" onClick={save} disabled={busy}><Save size={16}/>{busy?"Working…":"Save and publish"}</button></div>
        <div className="admin-tip"><Check size={16}/> Changes are stored in Supabase and appear on the public website. Keep your admin password private.</div>
      </div>}
    </div>
  </main>;
}

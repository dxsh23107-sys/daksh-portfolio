-- Run this entire script in Supabase Dashboard > SQL Editor.
-- Replace the email below with the exact email address you will use for the admin login.
create table if not exists public.portfolio_content (
  id text primary key check (id = 'main'),
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.portfolio_content enable row level security;

drop policy if exists "Public can read portfolio" on public.portfolio_content;
create policy "Public can read portfolio"
on public.portfolio_content for select
to anon, authenticated
using (true);

drop policy if exists "Only owner can update portfolio" on public.portfolio_content;
create policy "Only owner can update portfolio"
on public.portfolio_content for all
to authenticated
using ((auth.jwt() ->> 'email') = 'daksh23107@gmail.com')
with check ((auth.jwt() ->> 'email') = 'Daksh@2301007');

insert into public.portfolio_content (id, content)
values ('main', '{
  "name":"Daksh Prajapati",
  "title":"IT Student · Developer · Digital Creator",
  "location":"Mehsana, Gujarat, India",
  "intro":"I build digital experiences, explore technology, and bring ideas to life through code and creativity.",
  "about":"I’m an Information Technology undergraduate at LDRP Institute of Technology and Research. My interests sit at the intersection of software development, digital marketing, and creative media.",
  "email":"daksh23107@gmial.com",
  "github":"https://github.com/dxsh23107-sys",
  "linkedin":"https://www.linkedin.com/in/daksh-prajapati-617100321/",
  "resume":"https://canva.link/ar15zexjwrwriod",
  "portrait":"",
  "skills":["Python","C","C++","Java","JavaScript","HTML","CSS","Social Media Ads","CapCut","DaVinci Resolve — learning"],
  "projects":[
    {"name":"GlobeTrotter","number":"01","category":"Full-stack · Hackathon","status":"Odoo Hackathon project","description":"A modern full-stack travel planning application for building trips that move beyond a single destination.","details":["Multi-city itinerary building","Trip budget tracking","Destination discovery","Collaborative trip sharing"],"stack":["Full-stack development","Product thinking","Travel technology"],"url":"","github":"","image":""},
    {"name":"GYMFLOW","number":"02","category":"SaaS · Web application","status":"In development","description":"A gym-owner platform designed to simplify membership registration and everyday gym administration.","details":["Gym owner registration and authentication","QR-based membership registration flow","Customizable gym branding and offers","Membership administration"],"stack":["React","TypeScript","Python","FastAPI","API development"],"url":"","github":"","image":""},
    {"name":"Wandermate Traverse","number":"03","category":"Travel · Web platform","status":"Live","description":"A travel discovery concept focused on hidden gems, raw experiences, and meaningful escapes.","details":["Travel discovery and destination storytelling","Brand and product development","Live web deployment"],"stack":["Web development","Digital branding","Travel"],"url":"https://wandermatetraverse.co.in","github":"","image":""}
  ],
  "marketing":["Facebook advertising campaigns for own pages and projects","Instagram advertising campaigns for own pages and projects","Social media content and audience growth"],
  "creative":["CapCut — video editing and short-form content","DaVinci Resolve — currently learning","Cricket-focused content creation and visual storytelling"],
  "education":[
    {"qualification":"B.E. Information Technology","institution":"LDRP Institute of Technology and Research (KSV)","result":"8 CGPA","year":"Expected 2029 · Semester 4"},
    {"qualification":"Higher Secondary (12th)","institution":"Sabari Vidhya Vihar","result":"65%","year":"2025"},
    {"qualification":"Secondary (10th)","institution":"Podar International School","result":"78%","year":"2023"}
  ],
  "socials":[
    {"platform":"YouTube","handle":"The.cric8edit","metric":"2.9K+ subscribers","url":"https://www.youtube.com/@the.cric8edit/videos","note":"Cricket-focused video content"},
    {"platform":"Instagram","handle":"@8dt_4_u","metric":"1K+ followers","url":"https://www.instagram.com/8dt_4_u/","note":"Social content and creator presence"}
  ],
  "values":["Curiosity over assumptions","Learn by building","Make ideas useful"],
  "availability":"Open to collaborations, internships, and interesting projects."
}')
on conflict (id) do nothing;

-- Create a public image bucket for portfolio assets.
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

drop policy if exists "Public can view portfolio media" on storage.objects;
create policy "Public can view portfolio media"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'portfolio-media');

drop policy if exists "Admin can upload portfolio media" on storage.objects;
create policy "Admin can upload portfolio media"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'portfolio-media'
  and (auth.jwt() ->> 'email') = 'daksh2301@gmail.com'
);

drop policy if exists "Admin can update portfolio media" on storage.objects;
create policy "Admin can update portfolio media"
on storage.objects for update
to authenticated
using (
  bucket_id = 'portfolio-media'
  and (auth.jwt() ->> 'email') =  'daksh2301@gmail.com'
)
with check (
  bucket_id = 'portfolio-media'
  and (auth.jwt() ->> 'email') =  'daksh2301@gmail.com'
);

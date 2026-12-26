# Daksh Prajapati — Portfolio

A minimalist, editorial-style personal portfolio built with **Next.js + TypeScript**. It includes a public portfolio and a private `/admin` content editor. Supabase provides persistent content, admin authentication, and image storage. It is designed for Vercel deployment.

## Requirements

- Node.js 20.9+ (Node 22 LTS recommended)
- npm
- A Supabase project (free tier is enough to start)
- A Vercel account for deployment

## 1. Run locally on Windows

1. Extract the ZIP.
2. Open the extracted `daksh-portfolio` folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

5. Open http://localhost:3000

The public portfolio renders with starter content even before Supabase is configured. The admin editor requires Supabase.

## 2. Connect Supabase (required for real admin editing)

1. Create a project at https://supabase.com.
2. In Project Settings > API, copy the **Project URL** and **anon/public key**.
3. Paste them into `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

4. Open `supabase.sql`. Replace both occurrences of `REPLACE_WITH_YOUR_ADMIN_EMAIL` with the exact email you will use for admin login.
5. Run the SQL in Supabase Dashboard > SQL Editor.
6. In Supabase Dashboard > Authentication > Users, create your admin user with that email and a strong password. Disable public sign-ups if they are enabled.
7. Restart the local server (`Ctrl+C`, then `npm run dev`).
8. Visit http://localhost:3000/admin and sign in.

**Important:** Do not put a Supabase service-role key in this project or in any `NEXT_PUBLIC_` variable. The browser uses only the anon/public key; Row Level Security restricts writes to the one admin email configured in the SQL.

## 3. Edit your portfolio

After signing in at `/admin`, edit the JSON document and select **Save and publish**. You can update every public section, project, social profile, link, skill, education entry, image URL, and contact detail. Use valid JSON. The profile photo upload stores an image in Supabase Storage; save after upload to publish it.

You can restore the starter content in the admin editor. Make a copy of your content JSON before major changes.

## 4. Deploy to Vercel

1. Create a GitHub repository and push this project:

```powershell
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/daksh-portfolio.git
git push -u origin main
```

2. In https://vercel.com, choose **Add New > Project**, import the repository, and deploy.
3. In Vercel Project > Settings > Environment Variables, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Redeploy after adding the variables.
5. In Supabase Authentication > URL Configuration, add your Vercel production URL to **Site URL** and **Redirect URLs** (for example `https://your-project.vercel.app/**`).

The public website is `/`; the admin page is `/admin`.

## 5. Before publishing publicly

- Confirm whether `daksh23107@gmial.com` is correct or should be `daksh23107@gmail.com`. The current starter content preserves the address exactly as supplied.
- Upload your real profile photo from the admin page.
- Add verified project screenshots and GitHub repository links.
- Confirm the exact live URL and project status for GlobeTrotter and GYMFLOW.
- The phone number and date of birth are intentionally not displayed publicly.
- Review the resume link and replace it if you have a downloadable PDF URL.
- Do not publish private keys, passwords, or personal documents.

## Tech stack

- Next.js 15
- React 19
- TypeScript
- Custom CSS
- Supabase Auth, Postgres, and Storage
- Vercel hosting

## Notes

The site has a local starter-content fallback. Persistent admin editing is activated only after Supabase setup. This ZIP does not log in to your PC or Vercel, push to your GitHub, or deploy on your behalf; follow the steps above using your own accounts.

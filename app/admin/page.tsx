
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import {
  ArrowLeft,
  Check,
  LogIn,
  LogOut,
  Save,
  UploadCloud,
} from "lucide-react";

import {
  defaultContent,
  type SiteContent,
} from "@/lib/content";

import { getSupabase } from "@/lib/supabase";

export default function AdminPage() {
  const [session, setSession] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState(
    "Connect Supabase to enable secure editing."
  );

  const [busy, setBusy] = useState(false);

  const [json, setJson] = useState(
    JSON.stringify(defaultContent, null, 2)
  );

  const supabase = getSupabase();

  // Load authentication session and saved portfolio content.
  useEffect(() => {
    if (!supabase) return;

    let active = true;

    async function initialize() {
      try {
        const { data, error } = await supabase!.auth.getSession();

        if (!active) return;

        if (error) {
          setMessage(error.message);
        } else {
          setSession(!!data.session);
        }

        const { data: savedData, error: loadError } =
          await supabase!
            .from("portfolio_content")
            .select("content")
            .eq("id", "main")
            .maybeSingle();

        if (!active) return;

        if (loadError) {
          setMessage(loadError.message);
        } else if (savedData?.content) {
          setJson(
            JSON.stringify(savedData.content, null, 2)
          );
        }
      } catch {
        if (active) {
          setMessage("Unable to connect to Supabase.");
        }
      }
    }

    void initialize();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, authSession) => {
      setSession(!!authSession);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  // Admin login.
  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!supabase) {
      setMessage(
        "Add your Supabase URL and anon key to .env.local first."
      );
      return;
    }

    setBusy(true);
    setMessage("Signing in...");

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setMessage(error.message);
      } else {
        setMessage("Successfully signed in.");
        setPassword("");
      }
    } catch {
      setMessage("Something went wrong while signing in.");
    } finally {
      setBusy(false);
    }
  }

  // Save portfolio content.
  async function save() {
    if (!supabase) {
      setMessage("Supabase is not configured.");
      return;
    }

    if (!session) {
      setMessage("Please sign in before saving.");
      return;
    }

    let parsed: SiteContent;

    try {
      parsed = JSON.parse(json) as SiteContent;
    } catch {
      setMessage("The JSON has a syntax error. Fix it before saving.");
      return;
    }

    setBusy(true);
    setMessage("Saving changes...");

    try {
      const { error } = await supabase
        .from("portfolio_content")
        .upsert({
          id: "main",
          content: parsed,
          updated_at: new Date().toISOString(),
        });

      if (error) {
        setMessage(error.message);
      } else {
        setMessage(
          "Saved successfully. Your portfolio content is updated."
        );
      }
    } catch {
      setMessage("Unable to save changes. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  // Upload profile photograph.
  async function upload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!supabase || !session) {
      setMessage("Please sign in to upload images.");
      return;
    }

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image file.");
      return;
    }

    setBusy(true);
    setMessage("Uploading profile photo...");

    try {
      const ext = file.name.split(".").pop() || "jpg";

      const path = `portfolio/${Date.now()}.${ext}`;

      const { error } = await supabase.storage
        .from("portfolio-media")
        .upload(path, file, {
          upsert: true,
        });

      if (error) {
        setMessage(error.message);
        return;
      }

      const { data } = supabase.storage
        .from("portfolio-media")
        .getPublicUrl(path);

      const parsed = JSON.parse(json) as SiteContent;

      parsed.portrait = data.publicUrl;

      setJson(JSON.stringify(parsed, null, 2));

      setMessage(
        "Photo uploaded. Click Save and publish to update your portfolio."
      );
    } catch {
      setMessage(
        "Image uploaded, but the portfolio JSON could not be updated."
      );
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  }

  // Sign out.
  async function logout() {
    if (!supabase) return;

    setBusy(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        setMessage(error.message);
      } else {
        setSession(false);
        setMessage("You have signed out.");
      }
    } catch {
      setMessage("Unable to sign out.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <Link href="/" className="wordmark">
          DP<span>.</span>
        </Link>

        <Link href="/" className="admin-back">
          <ArrowLeft size={15} />
          View portfolio
        </Link>
      </header>

      <div className="admin-shell">
        <span className="section-number">
          PRIVATE AREA / CONTENT MANAGEMENT
        </span>

        <h1>
          Portfolio
          <br />
          <em>control room.</em>
        </h1>

        <p className="admin-lead">
          Update the information, projects, links, and visual assets
          shown on your public portfolio.
        </p>

        {!supabase && (
          <div className="setup-warning">
            <b>Setup required</b>
            <p>
              This project is ready for Supabase, but the database
              connection has not been configured yet. Follow the
              README setup guide, add your environment variables,
              and restart the development server.
            </p>
          </div>
        )}

        {!session ? (
          <form className="login-panel" onSubmit={login}>
            <h2>Admin sign in</h2>

            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Your admin email"
                autoComplete="username"
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Supabase Auth password"
                autoComplete="current-password"
              />
            </label>

            <button
              type="submit"
              className="button button-dark"
              disabled={busy || !supabase}
            >
              <LogIn size={16} />
              {busy ? "Signing in..." : "Sign in securely"}
            </button>

            <p className="form-message" aria-live="polite">
              {message}
            </p>
          </form>
        ) : (
          <div className="editor-panel">
            <div className="editor-top">
              <div>
                <h2>Site content</h2>
                <p>
                  Full control of the public portfolio data.
                </p>
              </div>

              <button
                type="button"
                className="button button-outline"
                onClick={logout}
                disabled={busy}
              >
                <LogOut size={15} />
                Sign out
              </button>
            </div>

            <div className="editor-tools">
              <label className="upload-button">
                <UploadCloud size={16} />
                Upload profile photo

                <input
                  type="file"
                  accept="image/*"
                  onChange={upload}
                  disabled={busy}
                />
              </label>

              <button
                type="button"
                className="button button-outline"
                onClick={() =>
                  setJson(
                    JSON.stringify(defaultContent, null, 2)
                  )
                }
                disabled={busy}
              >
                Restore starter content
              </button>
            </div>

            <label className="json-label">
              CONTENT JSON
              <span>
                Edit any field, section, project, skill, or link below.
              </span>
            </label>

            <textarea
              className="json-editor"
              spellCheck={false}
              value={json}
              onChange={(e) => setJson(e.target.value)}
              disabled={busy}
            />

            <div className="editor-footer">
              <p className="form-message" aria-live="polite">
                {message}
              </p>

              <button
                type="button"
                className="button button-dark"
                onClick={save}
                disabled={busy}
              >
                <Save size={16} />
                {busy ? "Working..." : "Save and publish"}
              </button>
            </div>

            <div className="admin-tip">
              <Check size={16} />
              Changes are stored in Supabase and appear on the
              public website. Keep your admin password private.
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

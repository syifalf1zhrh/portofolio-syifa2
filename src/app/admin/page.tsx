"use client";

import { useEffect, useState, type FormEvent } from "react";

const ENV_CLIENT_ID = process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID || "";
const LOCAL_KEY = "syifa_cms_github_client_id";
const REPO = "syifalf1zhrh/portofolio-syifa2";

function getConfig(origin: string, clientId: string) {
  return {
    backend: {
      name: "github",
      repo: REPO,
      branch: "main",
      auth_type: "implicit",
      app_id: clientId,
      commit_messages: {
        create: "CMS: create {{collection}} {{slug}}",
        update: "CMS: update {{collection}} {{slug}}",
        delete: "CMS: delete {{collection}} {{slug}}",
        uploadMedia: "CMS: upload {{path}}",
        deleteMedia: "CMS: delete {{path}}",
      },
    },
    site_url: origin,
    base_url: `${origin}/admin`,
    display_url: origin,
    media_folder: "public/images/cms",
    public_folder: "/images/cms",
    collections: [
      {
        name: "profile",
        label: "Profile & Contact",
        files: [
          {
            name: "profile",
            label: "Profile, bio & contact",
            file: "src/data/content/profile.json",
            fields: [
              { label: "Name", name: "name", widget: "string" },
              { label: "Monogram", name: "monogram", widget: "string" },
              { label: "Headline", name: "headline", widget: "text" },
              { label: "Introduction", name: "introduction", widget: "text" },
              { label: "Academic background", name: "academicBackground", widget: "text" },
              { label: "Career direction", name: "careerDirection", widget: "string" },
              { label: "Interest statement", name: "interestStatement", widget: "text" },
              {
                label: "About paragraphs",
                name: "aboutParagraphs",
                widget: "list",
                field: { label: "Paragraph", name: "paragraph", widget: "text" },
              },
              { label: "Email", name: "email", widget: "string" },
              { label: "Phone", name: "phone", widget: "string" },
              { label: "Location", name: "location", widget: "string" },
              { label: "LinkedIn URL", name: "linkedinUrl", widget: "string" },
              { label: "LinkedIn label", name: "linkedinLabel", widget: "string" },
              { label: "GitHub URL (optional)", name: "githubUrl", widget: "string", required: false },
              { label: "GitHub label (optional)", name: "githubLabel", widget: "string", required: false },
              { label: "CV file path", name: "cvPath", widget: "string" },
              { label: "CV file name", name: "cvFileName", widget: "string" },
              {
                label: "Portrait image",
                name: "portraitImage",
                widget: "image",
                media_folder: "public/images/profile",
                public_folder: "/images/profile",
              },
              { label: "Portrait alt text", name: "portraitAlt", widget: "text" },
              {
                label: "Homepage cover photo",
                name: "heroImage",
                widget: "image",
                media_folder: "public/images/profile",
                public_folder: "/images/profile",
              },
              { label: "Homepage cover alt text", name: "heroImageAlt", widget: "text" },
              { label: "Homepage cover caption", name: "heroCaption", widget: "string" },
              { label: "Availability", name: "availability", widget: "string" },
            ],
          },
        ],
      },
      {
        name: "projects",
        label: "Projects",
        files: [
          {
            name: "projects",
            label: "All projects",
            file: "src/data/content/projects.json",
            fields: [
              {
                label: "Projects",
                name: "projects",
                widget: "list",
                fields: [
                  { label: "ID", name: "id", widget: "string" },
                  { label: "Title", name: "title", widget: "string" },
                  { label: "Slug (URL)", name: "slug", widget: "string" },
                  { label: "Short description", name: "shortDescription", widget: "text" },
                  { label: "Full description", name: "fullDescription", widget: "text" },
                  { label: "Purpose", name: "purpose", widget: "text" },
                  { label: "Category", name: "category", widget: "string" },
                  { label: "Period", name: "period", widget: "string" },
                  {
                    label: "Contribution",
                    name: "contribution",
                    widget: "list",
                    field: { label: "Point", name: "point", widget: "text" },
                  },
                  {
                    label: "Technologies",
                    name: "technologies",
                    widget: "list",
                    field: { label: "Technology", name: "technology", widget: "string" },
                  },
                  { label: "Status", name: "status", widget: "text" },
                  { label: "Featured on homepage", name: "featured", widget: "boolean", default: false },
                  { label: "Active / visible", name: "active", widget: "boolean", default: true },
                  {
                    label: "Presentation",
                    name: "presentation",
                    widget: "select",
                    options: ["", "poster", "comic", "spread"],
                    default: "",
                    required: false,
                  },
                  {
                    label: "Cover image",
                    name: "coverImage",
                    widget: "image",
                    media_folder: "public/images/projects",
                    public_folder: "/images/projects",
                  },
                  {
                    label: "Gallery",
                    name: "gallery",
                    widget: "list",
                    fields: [
                      {
                        label: "Image",
                        name: "src",
                        widget: "image",
                        media_folder: "public/images/projects",
                        public_folder: "/images/projects",
                      },
                      { label: "Alt text", name: "alt", widget: "text" },
                      { label: "Caption", name: "caption", widget: "text", required: false },
                    ],
                  },
                  { label: "GitHub URL (optional)", name: "githubUrl", widget: "string", required: false },
                  { label: "Live/demo URL (optional)", name: "liveUrl", widget: "string", required: false },
                  {
                    label: "Other links (optional)",
                    name: "links",
                    widget: "list",
                    required: false,
                    fields: [
                      { label: "Label", name: "label", widget: "string" },
                      { label: "URL", name: "href", widget: "string" },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "skills",
        label: "Skills & Certificates",
        files: [
          {
            name: "skills",
            label: "Skills, certificates & languages",
            file: "src/data/content/skills.json",
            fields: [
              {
                label: "Skill groups",
                name: "skillGroups",
                widget: "list",
                fields: [
                  { label: "ID", name: "id", widget: "string" },
                  { label: "Category", name: "category", widget: "string" },
                  { label: "Description", name: "description", widget: "text" },
                  {
                    label: "Items",
                    name: "items",
                    widget: "list",
                    fields: [
                      { label: "Name", name: "name", widget: "string" },
                      {
                        label: "Context",
                        name: "context",
                        widget: "select",
                        options: ["Familiar with", "Academic experience", "Hands-on practice", "Currently learning"],
                      },
                      { label: "Note (optional)", name: "note", widget: "string", required: false },
                    ],
                  },
                ],
              },
              {
                label: "Certifications",
                name: "certifications",
                widget: "list",
                fields: [
                  { label: "Title", name: "title", widget: "string" },
                  { label: "Issuer", name: "issuer", widget: "string" },
                  { label: "Year", name: "year", widget: "string" },
                  { label: "Group", name: "group", widget: "string" },
                ],
              },
              {
                label: "Languages",
                name: "languages",
                widget: "list",
                fields: [
                  { label: "Language", name: "language", widget: "string" },
                  { label: "Proficiency", name: "proficiency", widget: "string" },
                  { label: "Note (optional)", name: "note", widget: "text", required: false },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "experience",
        label: "Activities",
        files: [
          {
            name: "experience",
            label: "Activities & experience",
            file: "src/data/content/experience.json",
            fields: [
              {
                label: "Experiences",
                name: "experiences",
                widget: "list",
                fields: [
                  { label: "ID", name: "id", widget: "string" },
                  { label: "Role", name: "role", widget: "string" },
                  { label: "Organization", name: "organization", widget: "string" },
                  { label: "Location", name: "location", widget: "string" },
                  { label: "Period", name: "period", widget: "string" },
                  { label: "Kind", name: "kind", widget: "select", options: ["Community", "Event", "Competition"] },
                  { label: "Description", name: "description", widget: "text" },
                  {
                    label: "Activities",
                    name: "activities",
                    widget: "list",
                    field: { label: "Activity", name: "activity", widget: "string" },
                  },
                  {
                    label: "Transferable skills",
                    name: "transferable",
                    widget: "list",
                    field: { label: "Skill", name: "skill", widget: "string" },
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "education",
        label: "Education",
        files: [
          {
            name: "education",
            label: "Education entries",
            file: "src/data/content/education.json",
            fields: [
              {
                label: "Education",
                name: "educationList",
                widget: "list",
                fields: [
                  { label: "ID", name: "id", widget: "string" },
                  { label: "Institution", name: "institution", widget: "string" },
                  { label: "Program", name: "program", widget: "string" },
                  { label: "Degree description", name: "degreeDescription", widget: "text" },
                  { label: "Local program name (optional)", name: "localProgramName", widget: "string", required: false },
                  { label: "Location", name: "location", widget: "string" },
                  { label: "Period", name: "period", widget: "string" },
                  {
                    label: "Notes",
                    name: "notes",
                    widget: "list",
                    field: { label: "Note", name: "note", widget: "text" },
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "interests",
        label: "Interests",
        files: [
          {
            name: "interests",
            label: "Technical interests & currently exploring",
            file: "src/data/content/interests.json",
            fields: [
              {
                label: "Technical interests",
                name: "technicalInterests",
                widget: "list",
                fields: [
                  { label: "ID", name: "id", widget: "string" },
                  { label: "Number", name: "number", widget: "string" },
                  { label: "Title", name: "title", widget: "string" },
                  {
                    label: "Level",
                    name: "level",
                    widget: "select",
                    options: ["Hands-on practice", "Academic exposure", "Learning interest"],
                  },
                  { label: "Summary", name: "summary", widget: "text" },
                  { label: "Evidence", name: "evidence", widget: "text" },
                ],
              },
              {
                label: "Currently exploring",
                name: "currentlyExploring",
                widget: "list",
                fields: [
                  { label: "ID", name: "id", widget: "string" },
                  { label: "Title", name: "title", widget: "string" },
                  { label: "Label", name: "label", widget: "string" },
                  { label: "Note", name: "note", widget: "text" },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "navigation",
        label: "Site Navigation",
        files: [
          {
            name: "navigation",
            label: "Nav links & issue details",
            file: "src/data/content/navigation.json",
            fields: [
              {
                label: "Navigation links",
                name: "navigation",
                widget: "list",
                fields: [
                  { label: "ID", name: "id", widget: "string" },
                  { label: "Label", name: "label", widget: "string" },
                  { label: "Link", name: "href", widget: "string" },
                ],
              },
              {
                label: "Issue details",
                name: "issue",
                widget: "object",
                fields: [
                  { label: "Magazine name", name: "magazine", widget: "string" },
                  { label: "Issue number", name: "number", widget: "string" },
                  { label: "Kicker", name: "kicker", widget: "string" },
                  { label: "Place", name: "place", widget: "string" },
                ],
              },
            ],
          },
        ],
      },
    ],
  };
}

export default function AdminPage() {
  const [clientId, setClientId] = useState(ENV_CLIENT_ID);
  const [input, setInput] = useState(ENV_CLIENT_ID);
  const [hydrated, setHydrated] = useState(false);
  const [editorReady, setEditorReady] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(LOCAL_KEY);
    if (saved) {
      setClientId(saved);
      setInput(saved);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || !clientId || editorReady) return;

    if (document.getElementById("nc-root")) {
      setEditorReady(true);
      return;
    }

    const observer = new MutationObserver(() => {
      if (document.getElementById("nc-root")) {
        setEditorReady(true);
        observer.disconnect();
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [clientId, editorReady, hydrated]);

  useEffect(() => {
    if (!hydrated || !clientId) return;

    (window as unknown as { CMS_MANUAL_INIT?: boolean }).CMS_MANUAL_INIT = true;

    const init = () => {
      const cms = (window as unknown as { CMS?: { init: (options: { config: unknown }) => void } }).CMS;
      if (!cms) return;
      cms.init({ config: getConfig(window.location.origin, clientId) });
    };

    const existing = document.querySelector<HTMLScriptElement>("script[data-decap-cms]");
    if (existing) {
      init();
      return;
    }

    const script = document.createElement("script");
    script.src = "/admin/decap-cms.js";
    script.async = true;
    script.dataset.decapCms = "true";
    script.onload = init;
    script.onerror = () => {
      script.remove();
      const fallback = document.createElement("script");
      fallback.src = "https://unpkg.com/decap-cms@3.19.0/dist/decap-cms.js";
      fallback.async = true;
      fallback.dataset.decapCms = "true";
      fallback.onload = init;
      document.body.appendChild(fallback);
    };
    document.body.appendChild(script);
  }, [clientId, hydrated]);

  const saveClientId = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = input.trim();
    if (!value) return;
    window.localStorage.setItem(LOCAL_KEY, value);
    setClientId(value);
  };

  if (!hydrated) {
    return (
      <main className="min-h-screen bg-paper px-4 py-12">
        <div className="mx-auto max-w-3xl border border-ink p-8">
          <p className="kicker text-ink-soft">Content manager</p>
          <h1 className="mt-4 font-display text-4xl uppercase tracking-[-0.03em]">Loading…</h1>
        </div>
      </main>
    );
  }

  if (!clientId) {
    const callback = typeof window === "undefined" ? "/admin" : `${window.location.origin}/admin`;
    return (
      <main className="min-h-screen bg-paper px-4 py-12">
        <div className="mx-auto max-w-3xl border border-ink p-8">
          <p className="kicker text-ink-soft">One-time CMS setup</p>
          <h1 className="mt-4 font-display text-5xl uppercase tracking-[-0.03em]">Connect the editor</h1>
          <ol className="mt-6 list-decimal space-y-3 pl-5 text-sm leading-7 text-ink-soft">
            <li>
              Open GitHub → Settings → Developer settings → <strong>OAuth Apps</strong> → New OAuth App.
            </li>
            <li>
              Set Authorization callback URL to <code className="border border-ink/30 px-1">{callback}</code>.
            </li>
            <li>Copy the Client ID (not the secret) and paste it below.</li>
          </ol>
          <form onSubmit={saveClientId} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="GitHub OAuth Client ID"
              aria-label="GitHub OAuth Client ID"
              className="min-h-11 flex-1 border border-ink bg-transparent px-4 text-sm"
            />
            <button
              type="submit"
              className="min-h-11 border border-ink bg-ink px-6 text-[0.68rem] font-semibold tracking-[0.2em] text-paper uppercase"
            >
              Save & continue
            </button>
          </form>
          <p className="mt-5 text-xs leading-6 text-ink-soft">
            The Client ID is public and is stored only in this browser. You can replace it anytime by clearing this site’s local storage.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-paper" style={editorReady ? { display: "none" } : undefined}>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="kicker text-ink-soft">Content manager</p>
        <h1 className="mt-2 font-display text-4xl uppercase tracking-[-0.03em]">Loading editor…
        </h1>
      </div>
    </main>
  );
}
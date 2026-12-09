# Amanuel Bereket — AI & Software Developer Portfolio

A minimal, interactive 3D personal portfolio built with **React**, **TypeScript**, **Vite**, **Three.js**, **Motion**, **Tailwind CSS**, **React Router**, **React Hook Form + Zod**, and an **Express** contact API.

Designed in **Pure Black (`#000000`)**, **Dark Charcoal (`#101010`)**, **White (`#FFFFFF`)**, **Light Gray (`#A3A3A3`)**, and **Acid Lemon (`#D7FF00`)**, highlighting Amanuel Bereket's path toward **AI Engineering**.

---

## Pages & Structure

- **Welcome Experience:** Interactive 3D layered neural network with live acid-lemon data packets, subtle AI core tracking, light humor, and immediate `Skip Intro`.
- **Home:** Clear introduction, interactive 3D neural network, Focus Areas, Projects, live GitHub repositories (`bamanuel977-afk` / `Big-Aman`), and Contact CTA.
- **About:** Concise, honest introduction and focus areas.
- **Projects:** Real active builds, experiments, and concepts (`JARVIS`, `PARTTRACE`, `Ethiopian Entrance Exam Bot`, `QELVI / Campus Connect`, `NEXORA`, `CALCVERSE`) with dedicated detail pages.
- **Skills:** Six clean categories (`AI`, `Programming`, `Backend`, `Databases`, `Application Development`, `Tools`) with honest stage labels.
- **Learning Journey:** Five clear learning stages leading toward AI engineering.
- **Contact:** Validated contact form (`POST /api/contact`) with spam protection and GitHub profile link.

---

## Updating Personal Content

| Content | File |
| :--- | :--- |
| Name, bio, focus areas, welcome lines | `src/data/profile.ts` |
| Active external links (GitHub, optional email/Telegram) | `src/data/socialLinks.ts` |
| Projects, statuses, and real repository/demo links | `src/data/projects.ts` |
| Skills & honest learning stages | `src/data/skills.ts` |
| Learning journey stages | `src/data/journey.ts` |
| Optional portrait photo | `public/images/profile/amanuel.jpg` |

---

## Running Locally (Windows PowerShell)

```powershell
npm install
npm run dev
```

### Type-Check & Production Build

```powershell
npm run lint
npm run build
```

---

## Optional Contact Forwarding

Set optional server-side environment variables in `.env` (see `.env.example`) for **Resend** email forwarding (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) or `CONTACT_WEBHOOK_URL`. Otherwise, valid submissions are stored securely on the server in `data/inquiries.json` (gitignored).

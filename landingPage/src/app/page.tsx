"use client";

import { useState, type SubmitEvent } from "react";

type ModalStep = "choose" | "candidate" | "company" | "submitted" | null;

export default function LandingPage() {
  const [step, setStep] = useState<ModalStep>(null);
  const [candidateType, setCandidateType] = useState<"Fresher" | "Experienced">(
    "Fresher",
  );
  const [companyName, setCompanyName] = useState("");
  const [notice, setNotice] = useState("");

  function openCandidate(type: "Fresher" | "Experienced") {
    setCandidateType(type);
    setStep("candidate");
  }

  function submitCompany(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setStep("submitted");
  }

  function showNotice(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3500);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f7f4] text-[#172b36]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="flex h-[76px] items-center justify-between">
          <a
            href="#top"
            className="flex items-center gap-2.5 font-[Manrope] text-xl font-extrabold tracking-tight"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-[#0f6b62] text-lg text-white">
              ✦
            </span>
            northstar
          </a>
          <nav className="flex items-center gap-5 text-sm text-[#697981]">
            <button
              onClick={() => setStep("company")}
              className="hidden transition hover:text-[#0f6b62] sm:block"
            >
              For companies
            </button>
            <button
              onClick={() => setStep("choose")}
              className="rounded-full border border-[#cedbd4] px-4 py-2.5 font-semibold text-[#172b36] transition hover:border-[#0f6b62] hover:text-[#0f6b62]"
            >
              Get started <span aria-hidden="true">↗</span>
            </button>
          </nav>
        </header>

        <section
          id="top"
          className="grid items-center gap-8 pb-10 pt-8 md:min-h-[620px] md:grid-cols-2 md:gap-10 md:pb-14 md:pt-10"
        >
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.15em] text-[#0f6b62]">
              <span className="size-2 rounded-full bg-[#88bd6d]" /> A clearer
              path to your next role
            </div>
            <h1 className="mx-auto mt-5 max-w-xl font-[Manrope] text-[52px] font-bold leading-[1.04] tracking-[-.065em] sm:text-6xl md:mx-0 md:text-[70px]">
              Good work
              <br />
              starts with <span className="text-[#0f6b62]">you.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#697981] sm:text-base md:mx-0">
              Whether you&apos;re taking your first step or your next big one,
              find a role that fits where you&apos;re going.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3 md:justify-start">
              <div className="flex -space-x-2">
                <span className="grid size-8 place-items-center rounded-full border-2 border-[#f6f7f4] bg-[#efd8c3] text-[10px] font-bold text-[#754d36]">
                  A
                </span>
                <span className="grid size-8 place-items-center rounded-full border-2 border-[#f6f7f4] bg-[#d6e9d4] text-[10px] font-bold text-[#315f43]">
                  R
                </span>
                <span className="grid size-8 place-items-center rounded-full border-2 border-[#f6f7f4] bg-[#dddafa] text-[10px] font-bold text-[#4d4681]">
                  M
                </span>
                <span className="grid size-8 place-items-center rounded-full border-2 border-[#f6f7f4] bg-[#f3d6d0] text-[10px] font-bold text-[#875344]">
                  S
                </span>
              </div>
              <p className="text-left text-[11px] leading-5 text-[#697981]">
                <strong className="block text-xs text-[#172b36]">
                  Your next chapter is out there.
                </strong>
                Meet the people already finding theirs.
              </p>
            </div>
          </div>

          <div className="relative mx-auto flex h-[405px] w-full max-w-[500px] items-center justify-center sm:h-[470px]">
            <div className="absolute right-[8%] top-[5%] aspect-square w-[80%] rounded-full bg-[#e7eee2] before:absolute before:inset-7 before:rounded-full before:border before:border-[#d2dfd1] after:absolute after:inset-14 after:rounded-full after:border after:border-[#d2dfd1]" />
            <div className="relative z-10 w-[min(100%,420px)] rotate-[-2deg] rounded-[19px] border border-[#e8ede8] bg-white p-4 shadow-[0_24px_70px_#193c3210] sm:p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="font-[Manrope] text-sm font-bold">
                    Your career snapshot
                  </div>
                  <div className="mt-1 text-[10px] text-[#9aa6a4]">
                    A little preview of what&apos;s possible
                  </div>
                </div>
                <span className="flex items-center gap-1.5 rounded-full bg-[#f0f6ec] px-2.5 py-1.5 text-[8px] font-bold tracking-wider text-[#5d8057]">
                  <i className="size-1.5 rounded-full bg-[#7cab62]" /> PREVIEW
                </span>
              </div>
              <div className="mb-3 flex items-center gap-3 rounded-xl border border-[#edf1e8] bg-[#f5f8f2] p-3">
                <span className="grid size-9 place-items-center rounded-xl bg-[#d8e9cb] font-bold text-[#47704d]">
                  Y
                </span>
                <div>
                  <div className="text-[11px] font-bold">
                    Your next move starts here
                  </div>
                  <div className="mt-1 text-[9px] text-[#87948d]">
                    Build a profile to make it yours
                  </div>
                </div>
                <span className="ml-auto text-lg text-[#83a76f]">✳</span>
              </div>
              <div className="mb-4 grid grid-cols-2 gap-2">
                <div className="relative rounded-xl border border-[#edf0eb] p-3">
                  <span className="absolute right-2 top-2 grid size-5 place-items-center rounded-md bg-[#eef3fa] text-xs text-[#6685a7]">
                    ⌕
                  </span>
                  <b className="text-[11px]">Your fit</b>
                  <p className="mt-1 text-[9px] text-[#8a9791]">
                    See roles that match you
                  </p>
                </div>
                <div className="relative rounded-xl border border-[#edf0eb] p-3">
                  <span className="absolute right-2 top-2 grid size-5 place-items-center rounded-md bg-[#eff6e9] text-xs text-[#6c9a62]">
                    ↗
                  </span>
                  <b className="text-[11px]">Your growth</b>
                  <p className="mt-1 text-[9px] text-[#8a9791]">
                    Know what to work on next
                  </p>
                </div>
              </div>
              <div className="mb-1 flex items-center justify-between">
                <div>
                  <b className="font-[Manrope] text-[11px]">
                    Opportunities worth a look
                  </b>
                  <p className="mt-1 text-[9px] text-[#9aa6a4]">
                    Picked around your goals and experience
                  </p>
                </div>
                <span className="rounded-full bg-[#f4f5f2] px-2 py-1 text-[7px] font-bold tracking-wide text-[#839087]">
                  FOR YOU
                </span>
              </div>
              <div className="flex items-center gap-2.5 border-b border-[#f0f2ef] py-2.5">
                <span className="grid size-8 place-items-center rounded-[9px] bg-[#ebeffa] text-sm text-[#6863a8]">
                  ✳
                </span>
                <div className="min-w-0 flex-1">
                  <b className="block truncate text-[10px]">
                    A role that fits your strengths
                  </b>
                  <span className="mt-1 block truncate text-[9px] text-[#899694]">
                    Relevant skills · Your preferred location
                  </span>
                </div>
                <span className="rounded-full bg-[#eef5e9] px-2 py-1.5 text-[8px] font-bold text-[#52794b]">
                  Fit
                </span>
              </div>
              <div className="flex items-center gap-2.5 py-2.5">
                <span className="grid size-8 place-items-center rounded-[9px] bg-[#e7f3ea] text-sm text-[#4d8962]">
                  ↗
                </span>
                <div className="min-w-0 flex-1">
                  <b className="block truncate text-[10px]">
                    A new path to explore
                  </b>
                  <span className="mt-1 block truncate text-[9px] text-[#899694]">
                    Based on what you want to do next
                  </span>
                </div>
                <span className="rounded-full bg-[#eef5e9] px-2 py-1.5 text-[8px] font-bold text-[#52794b]">
                  New
                </span>
              </div>
              <div className="mt-1 flex items-center gap-2.5 rounded-xl border border-dashed border-[#cadbc9] bg-[#fbfcf8] p-2.5">
                <span className="grid size-7 place-items-center rounded-lg bg-[#eaf3e2] text-[#628858]">
                  ⌑
                </span>
                <span>
                  <b className="block text-[9px]">Your personal dashboard</b>
                  <small className="mt-0.5 block text-[8px] text-[#8a9791]">
                    Matches, saved roles &amp; next steps
                  </small>
                </span>
                <span className="ml-auto text-sm text-[#0f6b62]">↗</span>
              </div>
            </div>
            <div className="absolute -right-1 top-[9%] z-20 rotate-[4deg] rounded-xl border border-[#e8ede8] bg-white px-4 py-3 shadow-lg">
              <div className="text-[9px] text-[#87948d]">
                A better way to search
              </div>
              <b className="mt-1 block font-[Manrope] text-lg">Made for you</b>
              <div className="mt-1 text-[9px] text-[#0f6b62]">
                Your goals. Your next step. ↗
              </div>
            </div>
            <div className="absolute -bottom-1 left-0 z-20 rotate-[3deg] rounded-xl border border-[#e8ede8] bg-white px-4 py-3 shadow-lg">
              <div className="text-[9px] text-[#87948d]">
                One profile. More direction.
              </div>
              <div className="mt-2 flex -space-x-1">
                <i className="size-5 rounded-full border-2 border-white bg-[#b7d9c4]" />
                <i className="size-5 rounded-full border-2 border-white bg-[#ead0b8]" />
                <i className="size-5 rounded-full border-2 border-white bg-[#c9c3e8]" />
              </div>
              <div className="mt-1 text-[9px] text-[#0f6b62]">
                See what could be next
              </div>
            </div>
            <div className="absolute bottom-[7%] right-[2%] z-20 grid size-12 rotate-12 place-items-center rounded-2xl bg-[#d5ef9c] text-xl font-bold text-[#0f6b62]">
              ✳
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-5 border-t border-[#e4eae4] py-7 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[.12em] text-[#95a19a]">
            A good place to grow
          </span>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 font-[Manrope] text-xs font-bold text-[#82908a] sm:gap-8 sm:text-sm">
            <span>vercel</span>
            <span>◈ notion</span>
            <span className="tracking-tight">Linear</span>
            <span className="italic">Brightside</span>
            <span>loom</span>
          </div>
        </section>
        <footer className="flex justify-between border-t border-[#e4eae4] py-5 text-[10px] text-[#94a09a]">
          <span>© 2025 northstar careers</span>
          <span>Made for what comes next.</span>
        </footer>
      </div>

      {step && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#10272079] p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setStep(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            className="relative max-h-[92vh] w-full max-w-[470px] overflow-y-auto rounded-[22px] bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              aria-label="Close"
              onClick={() => setStep(null)}
              className="absolute right-4 top-4 grid size-8 place-items-center rounded-full bg-[#f3f6f3] text-xl text-[#62736c] hover:bg-[#e8efea]"
            >
              ×
            </button>
            {step === "choose" && (
              <>
                <p className="text-[10px] font-bold uppercase tracking-[.13em] text-[#0f6b62]">
                  Welcome to northstar
                </p>
                <h2 className="mt-3 pr-6 font-[Manrope] text-2xl font-bold tracking-tight">
                  Where are you in your career?
                </h2>
                <p className="mb-6 mt-2 text-sm leading-6 text-[#697981]">
                  Choose the path that feels right. We&apos;ll take it from
                  there.
                </p>
                <div className="space-y-2.5">
                  <RoleButton
                    icon="✳"
                    title="I'm a fresher"
                    detail="Starting my career and ready to learn"
                    onClick={() => openCandidate("Fresher")}
                  />
                  <RoleButton
                    icon="↗"
                    title="I'm experienced"
                    detail="Looking for my next opportunity"
                    onClick={() => openCandidate("Experienced")}
                  />
                  <RoleButton
                    icon="▧"
                    title="I'm a company or HR"
                    detail="Building a team and finding great people"
                    onClick={() => setStep("company")}
                  />
                </div>
              </>
            )}
            {step === "candidate" && (
              <>
                <button
                  onClick={() => setStep("choose")}
                  className="mb-5 text-xs text-[#82918a] hover:text-[#0f6b62]"
                >
                  ← &nbsp;Back to choices
                </button>
                <p className="text-[10px] font-bold uppercase tracking-[.13em] text-[#0f6b62]">
                  {candidateType}
                </p>
                <h2 className="mt-3 font-[Manrope] text-2xl font-bold tracking-tight">
                  Your next step starts here.
                </h2>
                <p className="mb-6 mt-2 text-sm leading-6 text-[#697981]">
                  Sign in to discover opportunities that match your goals.
                </p>
                <button
                  onClick={() =>
                    showNotice(
                      "Connect this button to Google OAuth to enable sign-in.",
                    )
                  }
                  className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#dce4df] py-3 text-sm font-semibold transition hover:bg-[#f8faf8]"
                >
                  <GoogleMark /> Continue with Google
                </button>
                <div className="my-5 flex items-center gap-3 text-[10px] text-[#9ca9a3] before:h-px before:flex-1 before:bg-[#edf0ed] after:h-px after:flex-1 after:bg-[#edf0ed]">
                  OR
                </div>
                <label
                  className="mb-2 block text-xs font-semibold"
                  htmlFor="candidate-email"
                >
                  Continue with email
                </label>
                <input
                  id="candidate-email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#dce4df] px-3 py-3 text-sm outline-none focus:border-[#5b9d8a] focus:ring-4 focus:ring-[#e6f2ec]"
                />
                <button
                  onClick={() =>
                    showNotice(
                      "Connect your authentication provider to enable email sign-in.",
                    )
                  }
                  className="mt-3 w-full rounded-xl bg-[#0f6b62] py-3 text-sm font-bold text-white transition hover:bg-[#0a514b]"
                >
                  Continue with email
                </button>
                <p className="mt-4 text-center text-[10px] leading-5 text-[#99a49f]">
                  By continuing, you agree to our Terms of Service and Privacy
                  Policy.
                </p>
              </>
            )}
            {step === "company" && (
              <>
                <button
                  onClick={() => setStep("choose")}
                  className="mb-5 text-xs text-[#82918a] hover:text-[#0f6b62]"
                >
                  ← &nbsp;Back to choices
                </button>
                <p className="text-[10px] font-bold uppercase tracking-[.13em] text-[#0f6b62]">
                  For companies
                </p>
                <h2 className="mt-3 font-[Manrope] text-2xl font-bold tracking-tight">
                  Let&apos;s get to know your team.
                </h2>
                <p className="mb-6 mt-2 text-sm leading-6 text-[#697981]">
                  Share a few details to apply for an employer account.
                </p>
                <form onSubmit={submitCompany} className="space-y-3">
                  <Field
                    label="Company name"
                    name="companyName"
                    placeholder="e.g. Acme Studio"
                    required
                    value={companyName}
                    onChange={setCompanyName}
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block text-xs font-semibold">
                      Company type
                      <select
                        name="companyType"
                        required
                        defaultValue=""
                        className="mt-2 w-full rounded-xl border border-[#dce4df] bg-white px-3 py-3 text-sm font-normal outline-none focus:border-[#5b9d8a] focus:ring-4 focus:ring-[#e6f2ec]"
                      >
                        <option value="" disabled>
                          Select type
                        </option>
                        <option>Startup</option>
                        <option>Small business</option>
                        <option>Mid-size company</option>
                        <option>Enterprise</option>
                        <option>Recruitment agency</option>
                        <option>Non-profit</option>
                        <option>Other</option>
                      </select>
                    </label>
                    <Field
                      label="Work email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      required
                    />
                  </div>
                  <Field
                    label="Company website (optional)"
                    name="website"
                    type="url"
                    placeholder="https://yourcompany.com"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#0f6b62] py-3 text-sm font-bold text-white transition hover:bg-[#0a514b]"
                  >
                    Submit for review <span aria-hidden="true">→</span>
                  </button>
                  <p className="text-center text-[10px] leading-5 text-[#99a49f]">
                    Our team will review your application and email your
                    credentials once approved.
                  </p>
                </form>
              </>
            )}
            {step === "submitted" && (
              <div className="py-5 text-center">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-[#e8f5df] text-3xl text-[#0f6b62]">
                  ✓
                </span>
                <p className="mt-5 text-[10px] font-bold uppercase tracking-[.13em] text-[#0f6b62]">
                  Application received
                </p>
                <h2 className="mt-2 font-[Manrope] text-2xl font-bold">
                  Thanks, {companyName}.
                </h2>
                <p className="mx-auto mb-6 mt-3 max-w-sm text-sm leading-6 text-[#697981]">
                  Your company profile is now under review. Once approved,
                  we&apos;ll send your account credentials to your work email.
                </p>
                <button
                  onClick={() => setStep(null)}
                  className="rounded-xl bg-[#0f6b62] px-8 py-3 text-sm font-bold text-white hover:bg-[#0a514b]"
                >
                  Back to home
                </button>
              </div>
            )}
          </section>
        </div>
      )}
      {notice && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-xl bg-[#173b36] px-5 py-3 text-center text-xs text-white shadow-xl"
        >
          {notice}
        </div>
      )}
    </main>
  );
}

function RoleButton({
  icon,
  title,
  detail,
  onClick,
}: {
  icon: string;
  title: string;
  detail: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group flex w-full items-center gap-3 rounded-xl border border-[#e3e9e4] p-4 text-left transition hover:-translate-y-0.5 hover:border-[#7ba99a] hover:bg-[#f9fbf8]"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e9f3e7] text-lg text-[#0f6b62]">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <b className="block text-sm">{title}</b>
        <small className="mt-1 block text-[11px] text-[#81908a]">
          {detail}
        </small>
      </span>
      <span className="text-lg text-[#91a099] transition group-hover:translate-x-0.5 group-hover:text-[#0f6b62]">
        →
      </span>
    </button>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <label className="block text-xs font-semibold">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={
          onChange ? (event) => onChange(event.target.value) : undefined
        }
        className="mt-2 w-full rounded-xl border border-[#dce4df] px-3 py-3 text-sm font-normal outline-none placeholder:text-[#9aa6a4] focus:border-[#5b9d8a] focus:ring-4 focus:ring-[#e6f2ec]"
      />
    </label>
  );
}

function GoogleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="size-[17px]">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
        transform="translate(0 4)"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.4-4.55H24v9.02h12.9c-.58 2.96-2.25 5.47-4.73 7.16l7.64 5.93c4.46-4.12 7.17-10.2 7.17-17.56Z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59A14.43 14.43 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.2A23.93 23.93 0 0 0 0 24c0 3.88.93 7.56 2.56 10.78l7.97-6.19Z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.9-5.79l-7.64-5.93c-2.12 1.43-4.84 2.28-8.26 2.28-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
        transform="translate(0 -4)"
      />
    </svg>
  );
}

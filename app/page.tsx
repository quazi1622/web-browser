const deploymentOptions = [
  {
    name: "Vercel control panel",
    bestFor: "A polished Next.js front end, account setup, bookmarks, and launch links.",
    constraints:
      "Vercel serverless functions are not designed to keep a full remote desktop browser session running continuously.",
    steps: [
      "Deploy this Next.js launchpad to Vercel.",
      "Store provider URLs, access notes, and browser preferences as environment variables.",
      "Pair it with an external browser runtime such as Render, a VM, or a managed browser service.",
      "Use the launchpad as the secure checklist and dashboard for your portable browser.",
    ],
  },
  {
    name: "Render browser runtime",
    bestFor: "A containerized browser session with persistent service settings.",
    constraints:
      "Browser containers need authentication, resource limits, and careful handling of profiles and downloads.",
    steps: [
      "Create a Render Web Service from a browser container repository.",
      "Add a Dockerfile that runs Chromium with noVNC or a remote browser gateway.",
      "Set strong credentials with Render environment variables.",
      "Pin CPU and memory settings, then add a health check endpoint.",
      "Paste the Render service URL into this launchpad for daily use.",
    ],
  },
];

const checklist = [
  "Use a dedicated account for the portable browser provider.",
  "Enable MFA wherever the deployment platform supports it.",
  "Never commit secrets, cookies, browser profiles, or downloaded private files.",
  "Set an inactivity timeout so idle sessions shut down automatically.",
  "Prefer allow-listed users or SSO over a shared password link.",
  "Document how to rotate credentials and rebuild the browser image.",
];

const envTemplate = `# Vercel-hosted launchpad settings\nNEXT_PUBLIC_BROWSER_PROVIDER=render\nNEXT_PUBLIC_RENDER_BROWSER_URL=https://your-render-service.onrender.com\nNEXT_PUBLIC_SUPPORT_EMAIL=you@example.com\n\n# Keep private values in the runtime service, not in the public Next.js app\nBROWSER_USERNAME=replace-me\nBROWSER_PASSWORD=replace-me`;

const renderYaml = `services:\n  - type: web\n    name: portable-browser\n    runtime: docker\n    plan: starter\n    healthCheckPath: /\n    envVars:\n      - key: BROWSER_USERNAME\n        sync: false\n      - key: BROWSER_PASSWORD\n        sync: false`;

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="eyebrow">Next.js front end for Vercel or Render</div>
        <h1>Portable Browser Launchpad</h1>
        <p>
          Build a guided dashboard that helps you choose a hosting pattern, collect the right setup values,
          and follow safe deployment steps for a cloud-hosted browser environment.
        </p>
        <div className="heroActions">
          <a href="#planner" className="button primary">
            Compare options
          </a>
          <a href="#templates" className="button secondary">
            Copy templates
          </a>
        </div>
      </section>

      <section className="grid" id="planner" aria-label="Deployment planner">
        {deploymentOptions.map((option) => (
          <article className="card" key={option.name}>
            <div className="cardHeader">
              <h2>{option.name}</h2>
              <span>{option.bestFor}</span>
            </div>
            <p className="constraint">Important: {option.constraints}</p>
            <ol>
              {option.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </article>
        ))}
      </section>

      <section className="panel" aria-labelledby="workflow-title">
        <div>
          <p className="eyebrow">Recommended workflow</p>
          <h2 id="workflow-title">Use Vercel for the app, Render for the browser runtime</h2>
          <p>
            This split keeps the public Next.js experience fast and simple while the heavier browser process
            runs in a container platform that is better suited for long-running services.
          </p>
        </div>
        <div className="workflowSteps">
          <div><strong>1</strong><span>Deploy this front end to Vercel.</span></div>
          <div><strong>2</strong><span>Deploy a locked-down browser container to Render.</span></div>
          <div><strong>3</strong><span>Add the Render URL to Vercel as a public launch value.</span></div>
          <div><strong>4</strong><span>Protect access with MFA, strong secrets, and shutdown rules.</span></div>
        </div>
      </section>

      <section className="grid twoColumn" id="templates" aria-label="Configuration templates">
        <article className="card codeCard">
          <h2>Environment template</h2>
          <p>Start with these values locally and in Vercel project settings.</p>
          <pre><code>{envTemplate}</code></pre>
        </article>
        <article className="card codeCard">
          <h2>Render blueprint starter</h2>
          <p>Use this as a minimal render.yaml starting point for a Docker-based runtime.</p>
          <pre><code>{renderYaml}</code></pre>
        </article>
      </section>

      <section className="panel checklist" aria-labelledby="security-title">
        <div>
          <p className="eyebrow">Security checklist</p>
          <h2 id="security-title">Before you browse from the cloud</h2>
        </div>
        <ul>
          {checklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

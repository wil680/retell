import { FaAws, FaGithub, FaGitlab, FaSlack } from "react-icons/fa6";
import { SiPagerduty, SiSentry, SiVercel } from "react-icons/si";
import { useNavigate } from "react-router";
import { Logo } from "../components/Logo";
import "./LandingPage.css";

const EXAMPLE_EVENTS = [
  { time: "02:32", kind: "merge", text: "bump payments client" },
  { time: "03:12", kind: "alert", text: "5xx spike in checkout" },
  { time: "03:15", kind: "slack", text: "“looking into it”" },
  { time: "03:21", kind: "merge", text: "revert payments client" },
];

const INTEGRATIONS = [
  { name: "Sentry", url: "https://sentry.io", Icon: SiSentry },
  { name: "GitHub", url: "https://github.com", Icon: FaGithub },
  { name: "GitLab", url: "https://gitlab.com", Icon: FaGitlab },
  { name: "Slack", url: "https://slack.com", Icon: FaSlack },
  { name: "AWS", url: "https://aws.amazon.com", Icon: FaAws },
  { name: "Vercel", url: "https://vercel.com", Icon: SiVercel },
  { name: "PagerDuty", url: "https://www.pagerduty.com", Icon: SiPagerduty },
];

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <header>
        <Logo />
      </header>

      <main className="landing-main">
        <section className="landing-intro">
          <h1>Got paged?</h1>
          <p>
            See your alerts, commits and Slack messages on one timeline, so you
            can work out what broke.
          </p>
          <button
            type="button"
            className="button"
            onClick={() => navigate("/incidents")}
          >
            View incidents
          </button>
        </section>

        <section className="landing-example" aria-label="Example incident">
          <h2>checkout-api</h2>
          <ol>
            {EXAMPLE_EVENTS.map((event) => (
              <li key={event.time}>
                <time>{event.time}</time>
                <span>{event.kind}</span>
                <span>{event.text}</span>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="landing-integrations">
        <h2>Integrations</h2>
        <ul>
          {INTEGRATIONS.map(({ name, url, Icon }) => (
            <li key={name}>
              <a href={url}>
                <Icon aria-hidden="true" />
                {name}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}

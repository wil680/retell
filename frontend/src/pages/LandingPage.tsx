import { useNavigate } from "react-router";
import "./LandingPage.css";

const INCIDENT_ID = "bf584f09-4bfc-40c4-98c4-3487b700e2cc"; // hardcoded until there's a list of incidents

const EXAMPLE_EVENTS = [
  { time: "02:32", kind: "merge", text: "bump payments client" },
  { time: "03:12", kind: "alert", text: "5xx spike in checkout" },
  { time: "03:15", kind: "slack", text: "“looking into it”" },
  { time: "03:21", kind: "merge", text: "revert payments client" },
];

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <header className="landing-logo">retell</header>

      <main className="landing-main">
        <section className="landing-intro">
          <h1>Got paged?</h1>
          <p>See your alerts, commits and Slack messages on one timeline, so you can work out what broke.</p>
          <button type="button" onClick={() => navigate(`/incidents/${INCIDENT_ID}`)}>
            View incident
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
    </div>
  );
}

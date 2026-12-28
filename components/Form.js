import { useEffect, useState } from "react";
import CopyEmail from "./CopyEmail";

async function fetchChallenge() {
  const fallback = "Could not load verification. Please try again.";
  try {
    const res = await fetch("/api/contact-challenge", { cache: "no-store" });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || fallback);
    return { challenge: data, error: "" };
  } catch (err) {
    return { challenge: null, error: err.message || fallback };
  }
}

export default function Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle, sending, success, error
  const [errorMessage, setErrorMessage] = useState("");
  const [challenge, setChallenge] = useState(null);
  const [challengeAnswer, setChallengeAnswer] = useState("");
  const [challengeError, setChallengeError] = useState("");
  const [website, setWebsite] = useState("");

  const showChallenge = ({ challenge, error }) => {
    setChallenge(challenge);
    setChallengeError(error);
  };

  const loadChallenge = () => {
    setChallenge(null);
    setChallengeAnswer("");
    setChallengeError("");
    fetchChallenge().then(showChallenge);
  };

  useEffect(() => {
    fetchChallenge().then(showChallenge);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          website,
          challengeToken: challenge?.token,
          challengeAnswer,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error ||
            "Something went wrong. Please try again or reach out by email.",
        );
      }

      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("Submission error:", err);
      setStatus("error");
      setErrorMessage(
        err.message ||
          "Something went wrong. Please try again or reach out by email.",
      );
    }
  };

  const field = (name) => ({
    id: `form-${name}`,
    required: true,
    value: formData[name],
    onChange: (e) => setFormData({ ...formData, [name]: e.target.value }),
  });

  return (
    <section id="contact" className="wrap page contact">
      <div>
        <h1>Let’s talk</h1>
        <p className="lede">Have a project in mind? Send me a note.</p>
        <CopyEmail />
      </div>
      {status === "success" ? (
        <div className="sent" role="status">
          <h2>Message sent</h2>
          <p>Thanks for reaching out. I’ll get back to you soon.</p>
          <button
            type="button"
            className="button"
            onClick={() => {
              setStatus("idle");
              loadChallenge();
            }}
          >
            Send another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="pair">
            <div>
              <label htmlFor="form-name">Your name</label>
              <input type="text" autoComplete="name" {...field("name")} />
            </div>
            <div>
              <label htmlFor="form-email">Your email</label>
              <input type="email" autoComplete="email" {...field("email")} />
            </div>
          </div>
          <div>
            <label htmlFor="form-subject">What’s this about?</label>
            <input type="text" {...field("subject")} />
          </div>
          <div>
            <label htmlFor="form-message">What do you have in mind?</label>
            <textarea rows={6} {...field("message")} />
          </div>

          <div className="hidden" aria-hidden="true">
            <label htmlFor="form-website">Website</label>
            <input
              id="form-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="form-verification">
              Spam check: type the six characters in the image
            </label>
            {challenge ? (
              <div className="check">
                {/* Raster challenge deliberately has no text equivalent of the answer. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={challenge.image}
                  width={280}
                  height={85}
                  alt="Spam verification code"
                />
                <input
                  id="form-verification"
                  type="text"
                  pattern="[A-Ha-hJ-Nj-nP-Zp-z2-9]{6}"
                  maxLength={6}
                  autoComplete="off"
                  required
                  aria-describedby="form-verification-help"
                  value={challengeAnswer}
                  onChange={(e) => setChallengeAnswer(e.target.value)}
                />
              </div>
            ) : (
              <p role="status">{challengeError || "Loading the image…"}</p>
            )}
            <p id="form-verification-help">
              Upper or lower case both work. Can’t read it?{" "}
              <button
                type="button"
                className="link"
                onClick={loadChallenge}
                disabled={status === "sending"}
              >
                {challengeError ? "Try again" : "Get a new code"}
              </button>
            </p>
          </div>

          {status === "error" && (
            <p className="error" role="alert">
              {errorMessage}
            </p>
          )}
          <button
            type="submit"
            className="button"
            disabled={
              status === "sending" || !challenge || !challengeAnswer.trim()
            }
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
        </form>
      )}
    </section>
  );
}

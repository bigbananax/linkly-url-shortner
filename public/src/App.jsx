import { useState } from "react";

export default function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setShortUrl("");
    setLoading(true);

    try {
      const response = await fetch("/api/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not create the short link.");
      setShortUrl(data.shortUrl);
    } catch (error) {
      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setMessage("Copy was unavailable. Select and copy the link instead.");
    }
  }

  return (
    <main className="page-shell">
      <section className="shortener" aria-labelledby="page-title">
        <a className="brand" href="/" aria-label="Linkly home">linkly<span>.</span></a>
        <div className="eyebrow">A simpler way to share</div>
        <h1 id="page-title">Short links.<br /><span>Clear and simple.</span></h1>
        <p className="intro">Turn a long URL into a short link you can share anywhere.</p>

        <form className="link-form" onSubmit={handleSubmit}>
          <label htmlFor="url">Paste your long URL</label>
          <div className="form-row">
            <input
              id="url"
              name="url"
              type="url"
              placeholder="https://example.com/my-long-link"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? "Creating…" : "Shorten URL"}
            </button>
          </div>
          <p className="message" role="status" aria-live="polite">{message}</p>
        </form>

        {shortUrl && (
          <section className="result-card" aria-live="polite">
            <div className="result-icon" aria-hidden="true">↗</div>
            <div className="result-copy">
              <p>Your short link is ready</p>
              <a href={shortUrl}>{shortUrl}</a>
            </div>
            <button className="copy-button" type="button" onClick={copyLink}>
              {copied ? "Copied!" : "Copy"}
            </button>
          </section>
        )}

        <footer><span className="status-dot" /> Simple, fast, and ready to share</footer>
      </section>
      <div className="orb orb-one" aria-hidden="true" />
      <div className="orb orb-two" aria-hidden="true" />
    </main>
  );
}

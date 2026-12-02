
import { useState } from "react";
import "./App.css";

const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "mr", name: "Marathi", flag: "🇮🇳" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "it", name: "Italian", flag: "🇮🇹" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "ko", name: "Korean", flag: "🇰🇷" },
  { code: "zh", name: "Chinese", flag: "🇨🇳" },
  { code: "ar", name: "Arabic", flag: "🇸🇦" },
  { code: "pt", name: "Portuguese", flag: "🇵🇹" },
  { code: "ru", name: "Russian", flag: "🇷🇺" },
];

type HistoryItem = {
  id: number;
  original: string;
  translated: string;
  source: string;
  target: string;
};

function App() {
  const [source, setSource] = useState("en");
  const [target, setTarget] = useState("hi");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("translate-history") || "[]");
    } catch {
      return [];
    }
  });

  const sourceLanguage = languages.find((l) => l.code === source);
  const targetLanguage = languages.find((l) => l.code === target);

  async function translateText() {
    if (!input.trim()) {
      setError("Please enter some text to translate.");
      return;
    }

    if (input.length > 450) {
      setError("Please keep your text within 450 characters.");
      return;
    }

    if (source === target) {
      setError("Please select two different languages.");
      return;
    }

    setLoading(true);
    setError("");
    setOutput("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: input,
          source_language: source,
          target_language: target,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Translation failed. Please try again.");
      }

      setOutput(data.translated_text);

      const newItem: HistoryItem = {
        id: Date.now(),
        original: input,
        translated: data.translated_text,
        source,
        target,
      };

      setHistory((previous) => {
        const updated = [newItem, ...previous].slice(0, 10);
        localStorage.setItem("translate-history", JSON.stringify(updated));
        return updated;
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Cannot connect to the translation server."
      );
    } finally {
      setLoading(false);
    }
  }

  function swapLanguages() {
    setSource(target);
    setTarget(source);
    setInput(output || input);
    setOutput(input ? input : "");
    setError("");
  }

  async function copyTranslation() {
    if (!output) return;

    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Unable to copy. Please copy the text manually.");
    }
  }

  function useHistory(item: HistoryItem) {
    setInput(item.original);
    setOutput(item.translated);
    setSource(item.source);
    setTarget(item.target);
    setError("");
  }

  function clearHistory() {
    setHistory([]);
    localStorage.removeItem("translate-history");
  }

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="/">
          <span className="brand-icon">文</span>
          <span>Translate<span className="brand-accent">AI</span></span>
        </a>
        <div className="nav-right">
          <span className="free-label">✦ Free Translator</span>
          <span className="status"><span /> API Connected</span>
        </div>
      </header>

      <main className="main-content">
        <section className="hero">
          <div className="eyebrow">✦ BREAK LANGUAGE BARRIERS</div>
          <h1>Words connect <span>worlds.</span></h1>
          <p>Translate your thoughts into any language, instantly.</p>
        </section>

        <section className="translator">
          <div className="language-bar">
            <div className="language-select">
              <span className="language-icon">🌐</span>
              <select value={source} onChange={(e) => setSource(e.target.value)}>
                {languages.map((language) => (
                  <option key={language.code} value={language.code}>
                    {language.flag} {language.name}
                  </option>
                ))}
              </select>
            </div>

            <button className="swap-button" onClick={swapLanguages} title="Swap languages">
              ⇄
            </button>

            <div className="language-select target-select">
              <span className="language-icon">🌍</span>
              <select value={target} onChange={(e) => setTarget(e.target.value)}>
                {languages.map((language) => (
                  <option key={language.code} value={language.code}>
                    {language.flag} {language.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="translation-panels">
            <div className="text-panel">
              <div className="panel-heading">
                <span>YOUR TEXT</span>
                <span className="panel-language">{sourceLanguage?.name}</span>
              </div>

              <textarea
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setError("");
                }}
                placeholder="Enter the text you want to translate..."
                maxLength={450}
              />

              <div className="panel-footer">
                <span>{input.length}/450 characters</span>
                <button onClick={() => setInput("")} className="clear-button">
                  Clear
                </button>
              </div>
            </div>

            <div className="text-panel output-panel">
              <div className="panel-heading">
                <span>TRANSLATION</span>
                <span className="panel-language">{targetLanguage?.name}</span>
              </div>

              <div className={`output-text ${!output ? "placeholder" : ""}`}>
                {loading
                  ? "Translating your text..."
                  : output || "Your translation will appear here..."}
              </div>

              <div className="panel-footer">
                <span>{output.length} characters</span>
                <button
                  onClick={copyTranslation}
                  className="clear-button"
                  disabled={!output}
                >
                  {copied ? "✓ Copied" : "▢ Copy"}
                </button>
              </div>
            </div>
          </div>

          {error && <div className="error-message">⚠ {error}</div>}

          <button
            className="translate-button"
            onClick={translateText}
            disabled={loading || !input.trim()}
          >
            {loading ? "Translating..." : "✦ Translate Now →"}
          </button>

          <div className="privacy-note">
            <span>✦</span> Free translation powered by MyMemory API
          </div>
        </section>

        <section className="features">
          <div className="feature">
            <span className="feature-icon">⚡</span>
            <div><strong>Fast translation</strong><p>Get results in seconds</p></div>
          </div>
          <div className="feature">
            <span className="feature-icon">🌎</span>
            <div><strong>Multiple languages</strong><p>Translate across languages</p></div>
          </div>
          <div className="feature">
            <span className="feature-icon">🔒</span>
            <div><strong>Simple & easy</strong><p>A clean translation experience</p></div>
          </div>
        </section>

        {history.length > 0 && (
          <section className="history-section">
            <div className="history-heading">
              <div>
                <h2>Recent translations</h2>
                <p>Your last {history.length} translations</p>
              </div>
              <button onClick={clearHistory} className="clear-history">
                Clear history
              </button>
            </div>

            <div className="history-list">
              {history.map((item) => (
                <button
                  className="history-item"
                  key={item.id}
                  onClick={() => useHistory(item)}
                >
                  <span className="history-languages">
                    {item.source.toUpperCase()} → {item.target.toUpperCase()}
                  </span>
                  <span className="history-original">{item.original}</span>
                  <span className="history-translated">{item.translated}</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <span>TranslateAI © 2026</span>
        <span>Made with ♥ for everyone</span>
      </footer>
    </div>
  );
}

export default App;

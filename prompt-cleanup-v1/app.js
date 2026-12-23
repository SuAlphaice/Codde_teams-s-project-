(function () {
  const messy = document.getElementById("messy");
  const cleaned = document.getElementById("cleaned");
  const cleanBtn = document.getElementById("cleanBtn");
  const copyBtn = document.getElementById("copyBtn");
  const exampleBtn = document.getElementById("exampleBtn");
  const status = document.getElementById("status");
  const shorter = document.getElementById("shorter");
  const detailed = document.getElementById("detailed");
  const professional = document.getElementById("professional");

  const EXAMPLE = "hey can u um make this email sound better i need to tell boss i cant come tomorrow because i feel sick and also didnt finish report sry";

  function setStatus(msg) { status.textContent = msg; }
  function normalize(text) { return text.replace(/\s+/g, " ").replace(/\b(um+|uh+|like,?|you know,?)\b/gi, "").replace(/\s+/g, " ").trim(); }
  function sentenceCase(text) { if (!text) return text; return text.charAt(0).toUpperCase() + text.slice(1); }
  function splitSentences(text) { return text.split(/(?<=[.!?])\s+|\n+/).map(s => s.trim()).filter(Boolean); }
  function simplifySentence(s) {
    let out = s;
    out = out.replace(/\bhey\b[,! ]*/gi, "").replace(/\bcan u\b/gi, "can you").replace(/\bu\b/gi, "you").replace(/\br\b/gi, "are").replace(/\bpls\b/gi, "please").replace(/\bsry\b/gi, "sorry").replace(/\bboss\b/gi, "my manager").replace(/\bdidnt\b/gi, "didn\x27t").replace(/\bcant\b/gi, "can\x27t").replace(/\bi\b/g, "I").replace(/\s+/g, " ").trim();
    out = out.replace(/[!?]+/g, ".").replace(/\.+/g, ".");
    if (out && !/[.!?]$/.test(out)) out += ".";
    return sentenceCase(out);
  }
  function toProfessional(text) {
    let out = text;
    out = out.replace(/\bhey\b[,! ]*/gi, "");
    out = out.replace(/\bI need to tell my manager\b/gi, "Please inform my manager that");
    out = out.replace(/\bcan\x27t come tomorrow because I feel sick\b/gi, "I will be unable to come in tomorrow because I am unwell");
    out = out.replace(/\band also didn\x27t finish report sorry\.?/gi, "I also was unable to finish the report. I apologize for the inconvenience.");
    out = out.replace(/\bsorry\b/gi, "I apologize for the inconvenience");
    out = out.replace(/\bthanks\b/gi, "Thank you");
    out = out.replace(/\s+/g, " ").trim();
    return splitSentences(out).map(s => sentenceCase(s.trim())).join(" ");
  }
  function makeShorter(text) {
    const sentences = splitSentences(text);
    if (sentences.length <= 1) return text.replace(/Please inform my manager that /i, "").replace(/I apologize for the inconvenience\.?/gi, "").replace(/\s+/g," ").trim();
    return sentences.slice(0, Math.max(1, Math.ceil(sentences.length / 2))).join(" ");
  }
  function makeDetailed(text) {
    const extra = "Please include any important context, constraints, and the expected outcome.";
    if (text.toLowerCase().includes("expected outcome")) return text;
    return text + "\n\nAdditional detail: " + extra;
  }
  function cleanPrompt(raw) {
    let text = normalize(raw);
    if (!text) return "";
    let parts = text.split(/(?<=[.!?])\s+|\n+/).map(p => p.trim()).filter(Boolean);
    if (parts.length === 0) parts = [text];
    parts = parts.map(simplifySentence).filter(Boolean);
    const seen = new Set();
    parts = parts.filter(p => { const k = p.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
    let result = parts.join(" ");
    if (professional.checked) result = toProfessional(result);
    if (shorter.checked && detailed.checked) {
      result = splitSentences(result).join(" ");
      const first = splitSentences(result)[0] || "State the main request clearly.";
      result += "\n\nKey points:\n- Goal: " + first + "\n- Keep the response clear and direct.";
    } else if (shorter.checked) {
      result = makeShorter(result);
    } else if (detailed.checked) {
      result = makeDetailed(result);
    }
    result = result.replace(/\s+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
    if (result && !/[.!?\n]$/.test(result)) result += ".";
    return result;
  }

  cleanBtn.addEventListener("click", function () {
    const raw = messy.value;
    if (!raw.trim()) { cleaned.value = ""; setStatus("Paste a prompt first."); messy.focus(); return; }
    cleaned.value = cleanPrompt(raw);
    setStatus("Prompt cleaned. Review and copy when ready.");
  });
  copyBtn.addEventListener("click", async function () {
    const text = cleaned.value.trim();
    if (!text) { setStatus("Nothing to copy yet."); return; }
    try { await navigator.clipboard.writeText(text); setStatus("Copied to clipboard."); }
    catch (e) { cleaned.select(); document.execCommand("copy"); setStatus("Copied to clipboard."); }
  });
  exampleBtn.addEventListener("click", function () { messy.value = EXAMPLE; setStatus("Example loaded. Click \u201cClean up prompt\u201d."); messy.focus(); });
  messy.value = EXAMPLE;
})();

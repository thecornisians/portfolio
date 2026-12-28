import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyObfuscatedEmail, getObfuscatedEmail } from "../lib/email";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");

  const copy = async () => {
    const done = await copyObfuscatedEmail();
    setEmail(getObfuscatedEmail());
    setCopied(done);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <button type="button" className="button quiet" onClick={copy}>
      {copied ? <Check size={18} /> : <Copy size={18} />}
      <span aria-live="polite">
        {copied ? "Email copied" : email || "Copy my email"}
      </span>
    </button>
  );
}

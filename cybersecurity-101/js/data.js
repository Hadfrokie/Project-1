// Edit this file to add posts + glossary terms.
// Tip: Keep ids unique, lowercase, and use hyphens.

window.CYBER101 = {
  site: {
    name: "Cybersecurity 101",
    tagline: "Beginner-friendly cybersecurity lessons in plain English.",
  },

  categories: ["Passwords", "Phishing", "Malware", "Privacy", "Wi-Fi", "Basics"],

  posts: [
    {
      id: "start-here",
      title: "Start Here: How to Learn Cybersecurity (Without Feeling Lost)",
      date: "2026-01-11",
      category: "Basics",
      tags: ["beginner", "roadmap"],
      excerpt:
        "A simple, beginner roadmap: what to learn first, what to ignore for now, and how to practice safely.",
      minutes: 4,
      content: `
        <p>Cybersecurity can feel huge. Here’s a beginner path that works:</p>
        <ol>
          <li><strong>Accounts & Passwords:</strong> MFA, password managers, passphrases.</li>
          <li><strong>Phishing & Scams:</strong> how attackers trick people.</li>
          <li><strong>Device basics:</strong> updates, app permissions, backups.</li>
          <li><strong>Home Wi-Fi:</strong> router passwords, WPA2/WPA3, guest network.</li>
          <li><strong>Practice safely:</strong> labs (TryHackMe/Hack The Box beginner paths), not real targets.</li>
        </ol>
        <h2>Rule #1</h2>
        <p><strong>Don’t learn by attacking real systems.</strong> Use legal labs and practice environments.</p>
        <h2>What to do today</h2>
        <ul>
          <li>Turn on MFA for your email</li>
          <li>Use a password manager</li>
          <li>Update your phone + laptop</li>
        </ul>
      `,
    },

    {
      id: "phishing-basics",
      title: "Phishing Basics: How to Spot a Fake Message",
      date: "2026-01-11",
      category: "Phishing",
      tags: ["email", "social engineering"],
      excerpt:
        "Phishing is when someone tricks you into clicking, paying, or sharing secrets. Here’s what to look for.",
      minutes: 5,
      content: `
        <p><strong>Phishing</strong> is a trick message that tries to steal your info or money.</p>
        <h2>Common red flags</h2>
        <ul>
          <li><strong>Urgency:</strong> “NOW”, “last warning”, “account will be locked”</li>
          <li><strong>Fear or prizes:</strong> threats or “you won!” bait</li>
          <li><strong>Weird links:</strong> misspellings, random domains</li>
          <li><strong>Asks for secrets:</strong> passwords, OTP codes, bank info</li>
        </ul>
        <h2>Safe move</h2>
        <p>Don’t click. Go to the official website/app yourself. If unsure, ask someone you trust.</p>
        <h2>Mini-check</h2>
        <p>If they ask for your password or OTP code — it’s a scam.</p>
      `,
    },

    {
      id: "passwords-mfa",
      title: "Passwords + MFA: The 2-Step Defense",
      date: "2026-01-11",
      category: "Passwords",
      tags: ["mfa", "accounts"],
      excerpt:
        "Strong passwords are good, but MFA helps even if your password leaks.",
      minutes: 6,
      content: `
        <p>Use a <strong>password manager</strong> + turn on <strong>MFA</strong> for important accounts.</p>
        <h2>What’s MFA?</h2>
        <p>MFA (multi-factor authentication) is an extra check (like an authenticator app code).</p>
        <h2>Best practice</h2>
        <ul>
          <li>Use long unique passwords</li>
          <li>Use an authenticator app (better than SMS when possible)</li>
          <li>Store backup codes safely</li>
        </ul>
      `,
    },
  ],

  glossary: [
    { term: "MFA", definition: "Multi-Factor Authentication: an extra login step after your password." },
    { term: "Phishing", definition: "A trick message that tries to steal info, money, or access." },
    { term: "Malware", definition: "Malicious software designed to harm, spy, or take control of devices." },
    { term: "Patch", definition: "An update that fixes bugs and security vulnerabilities." },
    { term: "Ransomware", definition: "Malware that locks/encrypts files and demands payment." },
  ],

  resources: [
    { name: "TryHackMe (Beginner Paths)", note: "Guided hands-on labs for learning safely." },
    { name: "OWASP Top 10", note: "Common web app security risks (good reference list)." },
    { name: "NIST Password Guidance (overview)", note: "General modern password best practices." },
  ],
};

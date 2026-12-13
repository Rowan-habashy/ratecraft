# C4 Level 1 — System Context

[← System Design index](README.md)

```mermaid
flowchart TB
  beginner["<b>Beginner Freelancer</b><br/>[Person]<br/>Needs a sustainable rate<br/>and a project price"]
  established["<b>Established Freelancer</b><br/>[Person]<br/>Needs to reassess prices<br/>and negotiate offers"]

  subgraph boundary["System boundary: the freelancer's own browser"]
    ratecraft["<b>RateCraft</b><br/>[Software System]<br/>Calculates rates, prices, and earnings,<br/>recommends a response to an offer,<br/>and exports a private PDF"]
  end

  beginner -->|"Enters goals, project details, and offers"| ratecraft
  established -->|"Enters goals, existing rate, and offers;<br/>simulates alternatives"| ratecraft
  ratecraft -->|"Shows results and recommendations;<br/>downloads a PDF report"| beginner
  ratecraft -->|"Shows results and recommendations;<br/>downloads a PDF report"| established
```

RateCraft depends on **no external software system**. The freelancer's customer does not use it, and a downloaded PDF is under the freelancer's control. The browser and its storage are the environment RateCraft runs in, not separate systems. The same applies to the static host that delivers its files ([TDR-11](../../TDRs/TDR-11-static-hosting-with-github-and-vercel.md)): it receives no inputs or results.

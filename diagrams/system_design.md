# System Interface — Lung Sounds Tutor

```mermaid
graph LR

    %% ── LAYER 1: CLIENT ──
    subgraph L1["🖥️  Client Devices"]
        direction TB
        DEV["📱 Mobile / iPad / Desktop<br/>Web Browser"]
    end

    %% ── LAYER 2: APPLICATION ──
    subgraph L2["☁️  Cloud Application (Vercel)"]
        direction TB
        APP["Next.js Web Application<br/>─────────────────<br/>Pages · API Routes<br/>Firebase Auth SDK"]
    end

    %% ── LAYER 3: DATA ──
    subgraph L3["🗄️  Data & External Services"]
        direction TB
        AUTH["🔐 Firebase Auth<br/>Google OAuth / Email"]
        DB[("📂 Cloud Firestore<br/>users · examResults<br/>simulationResults · surveyResults")]
        EXT1["🌬️ Open-Meteo API<br/>Air Quality Data"]
        EXT2["📚 CrossRef API<br/>Research Articles"]
    end

    %% ── CONNECTIONS ──
    DEV  <==>|"HTTPS"| APP

    APP  <==>|"OAuth 2.0"| AUTH
    APP  <==>|"Firebase SDK"| DB
    APP  -->|"Server-side fetch<br/>(proxy via API Route)"| EXT1
    APP  -->|"Server-side fetch<br/>(proxy via API Route)"| EXT2

    %% ── STYLE ──
    style L1 fill:#dbeafe,stroke:#3b82f6,stroke-width:2px
    style L2 fill:#dcfce7,stroke:#22c55e,stroke-width:2px
    style L3 fill:#f3e8ff,stroke:#a855f7,stroke-width:2px

    style DEV  fill:#93c5fd,stroke:#2563eb,stroke-width:2px
    style APP  fill:#86efac,stroke:#16a34a,stroke-width:2px
    style AUTH fill:#fdba74,stroke:#ea580c,stroke-width:2px
    style DB   fill:#fca5a5,stroke:#dc2626,stroke-width:2px
    style EXT1 fill:#d8b4fe,stroke:#9333ea,stroke-width:2px
    style EXT2 fill:#d8b4fe,stroke:#9333ea,stroke-width:2px
```

| Layer | Component | Role |
|-------|-----------|------|
| **Client** | Mobile / iPad / Desktop | เข้าถึงระบบผ่าน Web Browser |
| **Application** | Next.js on Vercel | UI, Logic, API Proxy, Auth SDK |
| **Data** | Firebase Auth + Firestore | Authentication + Database |
| **External** | Open-Meteo / CrossRef | ข้อมูลคุณภาพอากาศ + งานวิจัย |

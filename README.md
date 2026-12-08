
# 🛡️ FairTier: Reputation-Based DeFi Dashboard

> **FairTier makes trust a first-class financial primitive.**
> A dynamic dashboard that rewards users with higher APY, lower fees, and boosted allocations based on their on-chain FairScale Reputation Score.

[![Watch the Demo](https://img.shields.io/badge/Watch-Demo_Video-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/3_R2IOWgBAc?si=2V8vWeMwov3y0b1Q)
[![Powered By FairScale](https://img.shields.io/badge/Powered_By-FairScale-00C853?style=for-the-badge)](https://fairscale.xyz)
[![Solana](https://img.shields.io/badge/Solana-Built_for_Speed-9945FF?style=for-the-badge&logo=solana&logoColor=white)](https://solana.com)

---

## 💡 The Problem vs. The Solution

**The Problem:** Most Web3 dApps treat all users the same. A bot with a fresh wallet gets the same access as a 5-year power user. Trust is binary (Connected vs. Not Connected).

**The FairTier Solution:** We use **FairScale** to turn reputation into granular utility.
* **Low Trust (<40):** Standard retail rates.
* **Verified Trust (>80):** "Gold Tier" benefits including **12% Lending APY** (vs 5%), **0.1% Swap Fees** (vs 0.3%), and **2.5x Airdrop Multipliers**.

## 🏗 Architecture Overview

FairTier uses a secure, serverless architecture to ensure reputation data is fetched reliably without exposing API credentials to the client.

```mermaid
graph TD
    User([User]) -->|Connects Wallet| UI[Frontend React + Vite]
    UI -->|Signs Transaction| Wallet[Solana Wallet Adapter]
    Wallet -->|Submit Tx| Solana[Solana Blockchain]
    
    subgraph Secure_Reputation_Check
        UI -->|Req: /fetch-fairscore| Edge[Supabase Edge Function]
        Edge -->|GET /v1/score w/ Bearer Token| FS_API[FairScale API]
        FS_API -->|Returns Score 92| Edge
        Edge -->|Returns JSON Payload| UI
    end
    
    UI -->|Unlock Gold Tier| User

    classDef secure fill:#d5f5e3,stroke:#333,stroke-width:2px;
    class Edge,FS_API secure;

```

* **Frontend:** React + Vite + Tailwind CSS (High-performance UI).
* **Wallet Integration:** Solana Wallet Adapter (Phantom, Solflare).
* **Reputation Layer:** **FairScale API** (Universal Reputation Layer).
* **Security (Backend):** **Supabase Edge Functions** act as a secure proxy to store the FairScale API Key as a server-side secret (`fetch-fairscore`).

### Data Flow

1. **Connect:** User connects wallet via Solana Adapter.
2. **Verify:** Frontend triggers the secure Edge Function.
3. **Fetch:** Edge Function calls `https://api.fairscale.xyz/v1/score/{address}` using the private Bearer Token.
4. **Transform:** The dashboard UI dynamically re-renders components based on the returned score (Red/Gray for low trust, Gold/Glowing for high trust).

## ✨ Key Features

### 1. 🟢 Live Reputation Scoring

The app queries the FairScale API in real-time. New wallets correctly show as "0 Score / High Risk," while active wallets display their true score.

### 2. 🔓 Dynamic DeFi Benefits

We demonstrate "meaningful use" of reputation data. The UI doesn't just show a number; it changes the product utilities:

* **Lending Protocol:** APY scales from **5%** to **12%**.
* **DEX Swap:** Fees drop from **0.3%** to **0.1%**.
* **Launchpad:** Multipliers increase from **1x** to **2.5x**.

### 3. ⚖️ "Judge Mode" (Simulation)

Since testing "Gold Tier" features requires a high-reputation wallet, we implemented a **Dev/Judge Toggle** in the footer.

* **Click "Judge Mode":** Instantly simulates a user with a Score of 92 (Verified).
* **Click again:** Reverts to live API data.

## 🚀 How to Run Locally

### Prerequisites

* Node.js (v18+)
* npm or yarn
* A FairScale API Key (for the backend)

### Installation

1. **Clone the repo**
```bash
git clone [https://github.com/Xzavior34/FairTier-dashboard.git](https://github.com/Xzavior34/FairTier-dashboard.git)
cd FairTier

```


2. **Install dependencies**
```bash
npm install

```


3. **Configure Supabase Edge Function**
* Set up a local Supabase instance or link to a remote project.
* Add your secret: `FAIRSCALE_API_KEY=your_key_here`.


4. **Run the App**
```bash
npm run dev

```



## 📸 Screenshots

| **Zero Trust (New Wallet)** | **Verified Trust (Gold Tier)** |
|:---:|:---:|
| ![Zero Trust](public/grey0.png) | ![Gold Tier](public/gold1.png) |
| *Restricted access, gray UI, low APY* | *Premium access, gold glow, boosted APY* |

## 🏆 Hackathon Tracks

Targeting the **Reputation-based rewards** track:

> *"Use FairScore or tiers to create multipliers, reward levels, or perks within a dApp."*

## 📜 License

MIT License. Built for the FairScale Solana Builder Bounty.

```

```

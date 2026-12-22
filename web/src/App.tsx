import { useState } from "react";
import { CatalogPanel } from "./components/CatalogPanel";
import { CollectionsPanel } from "./components/CollectionsPanel";
import { DownloadPanel } from "./components/DownloadPanel";
import { IdentityPanel } from "./components/IdentityPanel";
import { IndexBrowser } from "./components/IndexBrowser";
import { PrivatePanel } from "./components/PrivatePanel";
import { SeedPanel } from "./components/SeedPanel";
import { WalletBar } from "./components/WalletBar";
import { useWallet } from "./lib/useWallet";

const TABS = ["Index", "Catalog", "Seed", "Download", "Private", "Collections", "Identity"] as const;
type Tab = (typeof TABS)[number];

export default function App() {
  const wallet = useWallet();
  const [tab, setTab] = useState<Tab>("Index");
  const [magnet, setMagnet] = useState("");

  const openDownload = (uri: string) => {
    setMagnet(uri);
    setTab("Download");
  };

  return (
    <div className="app">
      <header>
        <div>
          <h1>anna</h1>
          <p className="sub">
            P2P file collaboration. No accounts. No cookies. Keys stay in your browser.
          </p>
        </div>
        <WalletBar wallet={wallet} />
      </header>
      <nav>
        {TABS.map((item) => (
          <button key={item} className={item === tab ? "active" : ""} onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </nav>
      <main>
        {tab === "Index" && <IndexBrowser onDownload={openDownload} />}
        {tab === "Catalog" && <CatalogPanel onDownload={openDownload} />}
        {tab === "Seed" && <SeedPanel wallet={wallet} />}
        {tab === "Download" && <DownloadPanel initialMagnet={magnet} />}
        {tab === "Private" && <PrivatePanel />}
        {tab === "Collections" && <CollectionsPanel wallet={wallet} />}
        {tab === "Identity" && <IdentityPanel />}
      </main>
    </div>
  );
}

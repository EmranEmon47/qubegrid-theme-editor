"use client";

import { useState } from "react";
import { FeaturedProductsSettings } from "@/components/settings/FeaturedProductsSettings";
import { FooterSettings } from "@/components/settings/FooterSettings";
import { GeneralSettings } from "@/components/settings/GeneralSettings";
import { HeaderSettings } from "@/components/settings/HeaderSettings";
import { HeroSettings } from "@/components/settings/HeroSettings";

const tabs = [
  { id: "general", label: "General", icon: "◌" },
  { id: "header", label: "Header", icon: "▤" },
  { id: "hero", label: "Hero", icon: "◈" },
  { id: "products", label: "Products", icon: "▧" },
  { id: "footer", label: "Footer", icon: "▱" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function CustomizationPanel() {
  const [activeTab, setActiveTab] = useState<TabId>("general");
  const activeIndex = tabs.findIndex((tab) => tab.id === activeTab);
  const tabComponents: Record<TabId, React.ReactNode> = {
    general: <GeneralSettings />,
    header: <HeaderSettings />,
    hero: <HeroSettings />,
    products: <FeaturedProductsSettings />,
    footer: <FooterSettings />,
  };

  return (
    <aside className="customization-panel">
      <div className="panel-topline">
        <div>
          <span className="panel-kicker">Your storefront</span>
          <h1>Customize</h1>
        </div>
        <span className="panel-step">
          {String(activeIndex + 1).padStart(2, "0")} <i>/</i> 05
        </span>
      </div>
      <div
        className="settings-tabs"
        role="tablist"
        aria-label="Storefront settings"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            className={`settings-tab flex h-[62px] flex-col items-center justify-center gap-1 rounded-[9px] border-0 bg-transparent text-[#8a948c] transition-colors hover:bg-[#f7f8f6] hover:text-[#425249] ${activeTab === tab.id ? "is-active bg-[#e9f0e9] text-[#2f4a3a]" : ""}`}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls="settings-tab-panel"
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={(event) => {
              const index = tabs.findIndex((item) => item.id === activeTab);
              const direction =
                event.key === "ArrowRight" || event.key === "ArrowDown"
                  ? 1
                  : event.key === "ArrowLeft" || event.key === "ArrowUp"
                    ? -1
                    : 0;
              if (!direction) return;
              event.preventDefault();
              const next =
                tabs[(index + direction + tabs.length) % tabs.length];
              setActiveTab(next.id);
              document.getElementById(`tab-${next.id}`)?.focus();
            }}
          >
            <span aria-hidden="true">{tab.icon}</span>
            <small>{tab.label}</small>
          </button>
        ))}
      </div>
      <div
        className="settings-tab-panel"
        id="settings-tab-panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
      >
        {tabComponents[activeTab]}
      </div>
      <div className="panel-footnote">
        <span>◈</span>
        <p>Changes update your storefront preview as you edit.</p>
      </div>
    </aside>
  );
}

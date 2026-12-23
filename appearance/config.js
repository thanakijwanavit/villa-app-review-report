// The editor stays on this origin and leaves the page as it is until somebody changes something.
(() => {
  const root = document.documentElement
  const roles = { bg: "--paper", surface: "--leaf", text: "--ink", muted: "--ink-2", accent: "--green", onAccent: "--green-ink", line: "--line" }
  window.APPEARANCE_CONFIG = {
    storageKey: "villa-82-appearance",
    position: "top-right",
    roles,
    modes: { light: {}, dark: {} },
    tokens: [...Object.values(roles), "--pain", "--mid", "--sans", "--head", "--r", "--ease"],
    map: { "--tw-radius": ["--r"], "--tw-ease": ["--ease"] },
    groups: ["colours", "fonts", "type", "radius", "motion", "language"],
    fonts: [{ id: "archivo", label: "Archivo", stack: 'Archivo, "Noto Sans Thai", sans-serif' }],
    languages: [{ code: "en", label: "English" }, { code: "th", label: "ไทย" }]
  }
  // the symbol speaks the language of the page
  const name = () => document.querySelector(".twb-launcher")?.setAttribute("aria-label", root.lang === "th" ? "ปรับหน้าตา" : "Customize appearance")
  new MutationObserver(() => { name(); window.AppearanceBar?.instance?.setLocale?.(root.lang) }).observe(root, { attributes: true, attributeFilter: ["lang"] })
})()

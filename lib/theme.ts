export const themeKey = 'portfolio-theme';
const preferences = ['system', 'light', 'dark'] as const;
type Theme = (typeof preferences)[number];

export function parseTheme(value: unknown): Theme {
  return preferences.find((option) => option === value) ?? 'system';
}

// Inline only the closed preference list and key before hydration.
export const themeBootstrap = `(function(){
 var choices=${JSON.stringify(preferences)}, t;
 try { t=localStorage.getItem('${themeKey}'); } catch {}
 document.documentElement.dataset.theme=choices.includes(t)?t:choices[0];
})();`;

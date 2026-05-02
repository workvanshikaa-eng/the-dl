// Tweaks panel for The Distribution Lab
// Loaded as Babel JSX. Depends on tweaks-panel.jsx primitives (TweaksPanel, useTweaks, ...).

const { useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "direction": "safe",
  "showGrain": true,
  "density": "comfortable",
  "headlineFont": "Instrument Serif",
  "showCaseStudyImages": true
}/*EDITMODE-END*/;

function TDLTweaks() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply theme
  useEffect(() => {
    if (window.TDL && window.TDL.applyTheme) {
      window.TDL.applyTheme(tweaks.direction);
    }
  }, [tweaks.direction]);

  // Apply grain visibility
  useEffect(() => {
    const g = document.querySelector('.ambient-grain');
    if (g) g.style.display = tweaks.showGrain ? '' : 'none';
  }, [tweaks.showGrain]);

  // Apply density
  useEffect(() => {
    const root = document.documentElement;
    if (tweaks.density === 'compact') {
      root.style.setProperty('--pad', 'clamp(16px, 3vw, 36px)');
    } else if (tweaks.density === 'spacious') {
      root.style.setProperty('--pad', 'clamp(28px, 6vw, 80px)');
    } else {
      root.style.removeProperty('--pad');
    }
  }, [tweaks.density]);

  // Apply headline font
  useEffect(() => {
    document.documentElement.style.setProperty('--serif',
      `'${tweaks.headlineFont}', 'Times New Roman', serif`);
  }, [tweaks.headlineFont]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Direction" subtitle="Three explorations of the same brand">
        <TweakRadio
          value={tweaks.direction}
          onChange={v => setTweak('direction', v)}
          options={[
            { value: 'safe', label: 'Safe' },
            { value: 'bold', label: 'Bold' },
            { value: 'experimental', label: 'Experimental' },
          ]}
        />
        <p style={{fontSize:11,color:'#888',margin:'6px 0 0',lineHeight:1.4}}>
          Safe = paper light · Bold = forest fields · Experimental = ink dark
        </p>
      </TweakSection>

      <TweakSection title="Headline font">
        <TweakSelect
          value={tweaks.headlineFont}
          onChange={v => setTweak('headlineFont', v)}
          options={[
            { value: 'Instrument Serif', label: 'Instrument Serif' },
            { value: 'Fraunces', label: 'Fraunces' },
            { value: 'EB Garamond', label: 'EB Garamond' },
            { value: 'DM Serif Display', label: 'DM Serif Display' },
            { value: 'Inter', label: 'Inter (sans)' },
          ]}
        />
      </TweakSection>

      <TweakSection title="Density">
        <TweakRadio
          value={tweaks.density}
          onChange={v => setTweak('density', v)}
          options={[
            { value: 'compact', label: 'Compact' },
            { value: 'comfortable', label: 'Comfortable' },
            { value: 'spacious', label: 'Spacious' },
          ]}
        />
      </TweakSection>

      <TweakSection title="Texture">
        <TweakToggle
          checked={tweaks.showGrain}
          onChange={v => setTweak('showGrain', v)}
          label="Ambient grain"
        />
      </TweakSection>
    </TweaksPanel>
  );
}

// Mount
const tweaksRoot = document.createElement('div');
document.body.appendChild(tweaksRoot);
ReactDOM.createRoot(tweaksRoot).render(<TDLTweaks />);

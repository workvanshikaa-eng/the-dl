// Three interactive tools for the TDL Free Tools page.
// Mounts into #auditor-app, #selector-app, #ideas-app.

const { useState, useMemo } = React;

const inputStyle = (dark) => ({
  width: '100%',
  padding: '14px 16px',
  background: dark ? 'var(--ink)' : 'var(--paper)',
  border: `1px solid ${dark ? 'rgba(246,244,238,0.18)' : 'var(--hair)'}`,
  borderRadius: 6,
  color: dark ? 'var(--paper)' : 'var(--ink)',
  fontFamily: 'var(--sans)',
  fontSize: 15,
  outline: 'none',
});

const btnStyle = (variant) => {
  if (variant === 'forest') return { background: 'var(--forest)', color: 'var(--paper)', border: 'none', padding: '14px 22px', borderRadius: 999, fontFamily: 'var(--sans)', fontWeight: 500, cursor: 'pointer', fontSize: 14 };
  if (variant === 'moss') return { background: 'var(--moss-2, #2BC18F)', color: 'var(--ink)', border: 'none', padding: '14px 22px', borderRadius: 999, fontFamily: 'var(--sans)', fontWeight: 500, cursor: 'pointer', fontSize: 14 };
  return { background: 'var(--ink)', color: 'var(--paper)', border: 'none', padding: '14px 22px', borderRadius: 999, fontFamily: 'var(--sans)', fontWeight: 500, cursor: 'pointer', fontSize: 14 };
};

// ============ AUDITOR ============
const auditQuestions = [
  { id: 'headline', q: 'My LinkedIn headline says exactly what I do and who for', dim: 'Headline' },
  { id: 'about', q: 'My About section tells a clear story (not a CV)', dim: 'About' },
  { id: 'cadence', q: 'I post at least 3 times a week', dim: 'Cadence' },
  { id: 'hooks', q: 'My posts open with a strong hook (not "Excited to share…")', dim: 'Content quality' },
  { id: 'specifics', q: 'I share real numbers, screenshots, and stories — not generic advice', dim: 'Content quality' },
  { id: 'audience', q: 'Most of my followers are in my ICP (not random connections)', dim: 'Audience quality' },
  { id: 'comments', q: 'I leave 5+ thoughtful comments on others\' posts each week', dim: 'Outbound activity' },
  { id: 'dms', q: 'I send personalised connection requests to my ICP weekly', dim: 'Outbound activity' },
  { id: 'media', q: 'I use carousels, images, or video — not just text', dim: 'Content quality' },
  { id: 'cta', q: 'My posts have a clear next step (comment, DM, link)', dim: 'Content quality' },
];

function Auditor() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    const total = auditQuestions.length;
    const yes = Object.values(answers).filter(v => v === 'yes').length;
    const partial = Object.values(answers).filter(v => v === 'partial').length;
    return Math.round(((yes + partial * 0.5) / total) * 100);
  }, [answers]);

  const verdict = score >= 80 ? 'Strong' : score >= 60 ? 'Good — gaps to close' : score >= 40 ? 'Needs work' : 'Start from scratch';
  const verdictColor = score >= 80 ? 'var(--forest)' : score >= 60 ? '#C2A23B' : '#C25A3B';

  if (submitted) {
    const recs = [];
    if (answers.headline !== 'yes') recs.push({ dim: 'Headline', text: 'Rewrite as: "[role] helping [ICP] do [outcome]". 8–10 words max.' });
    if (answers.about !== 'yes') recs.push({ dim: 'About', text: 'Open with a story or specific moment. Drop the third-person bio voice.' });
    if (answers.cadence !== 'yes') recs.push({ dim: 'Cadence', text: 'Aim for 5 posts/week (2 personal, 2 insight, 1 work).' });
    if (answers.hooks !== 'yes') recs.push({ dim: 'Hooks', text: 'First line ≠ summary. First line = a sentence that makes people stop scrolling.' });
    if (answers.audience !== 'yes') recs.push({ dim: 'Audience', text: 'Audit your last 200 followers. If <30% are ICP, your reach lies to you.' });
    if (answers.comments !== 'yes') recs.push({ dim: 'Outbound', text: 'Comment-led growth beats post-led growth in the first 90 days.' });

    return (
      <div>
        <div style={{display:'flex',alignItems:'baseline',gap:16,marginBottom:24}}>
          <div style={{fontFamily:'var(--serif)',fontSize:96,lineHeight:1,color:verdictColor}}>{score}</div>
          <div>
            <div style={{fontFamily:'var(--mono)',fontSize:11,letterSpacing:'0.12em',textTransform:'uppercase',color:'var(--muted)'}}>Profile score</div>
            <div style={{fontFamily:'var(--serif)',fontSize:32,marginTop:4}}>{verdict}</div>
          </div>
        </div>
        <div style={{height:8,background:'var(--paper)',borderRadius:999,overflow:'hidden',marginBottom:32}}>
          <div style={{height:'100%',width:`${score}%`,background:verdictColor,transition:'width 0.4s'}}></div>
        </div>
        <div style={{fontFamily:'var(--mono)',fontSize:11,letterSpacing:'0.12em',textTransform:'uppercase',color:'var(--muted)',marginBottom:16}}>Top recommendations</div>
        <ul style={{listStyle:'none',padding:0,margin:0}}>
          {recs.length === 0 ? (
            <li style={{padding:'18px 0',borderTop:'1px solid var(--hair)',fontFamily:'var(--serif)',fontSize:22,fontStyle:'italic'}}>You're already crushing it. Time to scale outbound.</li>
          ) : recs.map((r, i) => (
            <li key={i} style={{display:'grid',gridTemplateColumns:'120px 1fr',gap:16,padding:'18px 0',borderTop:'1px solid var(--hair)'}}>
              <span style={{fontFamily:'var(--mono)',fontSize:11,letterSpacing:'0.12em',textTransform:'uppercase',color:'var(--forest)'}}>{r.dim}</span>
              <span style={{fontSize:15,lineHeight:1.5}}>{r.text}</span>
            </li>
          ))}
        </ul>
        <div style={{borderTop:'1px solid var(--hair)',marginTop:16,paddingTop:32,display:'flex',gap:12,flexWrap:'wrap'}}>
          <a href="contact.html" style={btnStyle('default')}>Get a personalised strategy call →</a>
          <button onClick={() => { setAnswers({}); setSubmitted(false); }} style={{...btnStyle('default'),background:'transparent',color:'var(--ink)',border:'1px solid var(--hair-strong)'}}>Re-take audit</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{fontFamily:'var(--mono)',fontSize:11,letterSpacing:'0.12em',textTransform:'uppercase',color:'var(--muted)',marginBottom:16}}>10 questions · 2 minutes</div>
      <div style={{display:'flex',flexDirection:'column',gap:16}}>
        {auditQuestions.map((q, i) => (
          <div key={q.id} style={{background:'var(--paper)',border:'1px solid var(--hair)',borderRadius:8,padding:'18px 20px'}}>
            <div style={{display:'flex',gap:14,alignItems:'start'}}>
              <span style={{fontFamily:'var(--mono)',fontSize:11,color:'var(--muted)',minWidth:28}}>{String(i+1).padStart(2,'0')}</span>
              <div style={{flex:1}}>
                <div style={{fontSize:15,lineHeight:1.5,marginBottom:12}}>{q.q}</div>
                <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                  {['yes','partial','no'].map(opt => (
                    <button key={opt} onClick={() => setAnswers({...answers, [q.id]: opt})}
                      style={{
                        padding:'8px 14px',
                        borderRadius:999,
                        fontFamily:'var(--mono)',
                        fontSize:11,
                        letterSpacing:'0.08em',
                        textTransform:'uppercase',
                        cursor:'pointer',
                        border: answers[q.id] === opt ? '1px solid var(--forest)' : '1px solid var(--hair-strong)',
                        background: answers[q.id] === opt ? 'var(--forest)' : 'transparent',
                        color: answers[q.id] === opt ? 'var(--paper)' : 'var(--ink)',
                      }}>{opt}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => setSubmitted(true)}
        disabled={Object.keys(answers).length < auditQuestions.length}
        style={{...btnStyle('default'), marginTop:24, opacity: Object.keys(answers).length < auditQuestions.length ? 0.4 : 1}}
      >
        Get my score →
      </button>
    </div>
  );
}

// ============ SELECTOR ============
const selectorQs = [
  { id: 'budget', q: 'Monthly budget for distribution?', opts: ['< ₹50k', '₹50k–₹1.5L', '₹1.5L–₹4L', '₹4L+'] },
  { id: 'icp', q: 'Who is your buyer?', opts: ['SMB owners', 'Enterprise', 'Individual prosumer', 'Mid-market'] },
  { id: 'stage', q: 'Stage of your SaaS?', opts: ['Pre-launch', 'Early (0–100 customers)', 'Growing (100–1k)', 'Scaling (1k+)'] },
  { id: 'time', q: 'Hours per week founder can spend on distribution?', opts: ['< 2', '2–5', '5–10', '10+'] },
  { id: 'tried', q: 'What have you already tried?', opts: ['Nothing yet', 'LinkedIn — didn\'t stick', 'Cold email', 'Multiple channels'] },
];

function Selector() {
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const recs = useMemo(() => {
    const r = [];
    if (answers.icp === 'SMB owners' || answers.icp === 'Mid-market') {
      r.push({ name: 'LinkedIn — Founder-led', why: 'Your buyers live on LinkedIn. Founder content + targeted outbound is the highest ROI.' });
    }
    if (answers.icp === 'Enterprise') {
      r.push({ name: 'Email outbound', why: 'Enterprise buyers gate-keep on LinkedIn. Manual mailbox + Apollo + 2-week warm-up wins here.' });
      r.push({ name: 'Influencer (newsletter)', why: 'B2B newsletters reach decision-makers ABM-style.' });
    }
    if (answers.budget === '< ₹50k' || answers.stage === 'Pre-launch') {
      r.push({ name: 'Reddit + community seeding', why: 'Free + compounds. Slow but free. Match your runway.' });
    }
    if (answers.stage === 'Growing (100–1k)' || answers.stage === 'Scaling (1k+)') {
      r.push({ name: 'SEO + AEO', why: 'You have product-market fit signals. Time to compound organic.' });
    }
    if (answers.time === '< 2') {
      r.push({ name: 'Done-for-you LinkedIn', why: 'You don\'t have time to learn LinkedIn yourself. Outsource execution, keep voice.' });
    }
    return r.slice(0, 3);
  }, [answers]);

  if (showResults) {
    return (
      <div>
        <div style={{fontFamily:'var(--mono)',fontSize:11,letterSpacing:'0.12em',textTransform:'uppercase',color:'var(--moss-2,#2BC18F)',marginBottom:8}}>Your top channels</div>
        <h3 style={{fontFamily:'var(--serif)',fontSize:36,margin:'0 0 32px',color:'var(--paper)'}}>Focus here. Ignore the rest — for now.</h3>
        <ol style={{listStyle:'none',padding:0,margin:0,display:'flex',flexDirection:'column',gap:16}}>
          {recs.length === 0 ? (
            <li style={{padding:24,background:'rgba(246,244,238,0.06)',borderRadius:8,fontFamily:'var(--serif)',fontSize:22,color:'rgba(246,244,238,0.85)'}}>Answer all 5 questions to see your channels.</li>
          ) : recs.map((r, i) => (
            <li key={i} style={{padding:24,background:'rgba(246,244,238,0.06)',border:'1px solid rgba(246,244,238,0.12)',borderRadius:10,display:'grid',gridTemplateColumns:'60px 1fr',gap:24}}>
              <div style={{fontFamily:'var(--serif)',fontSize:42,color:'var(--moss-2,#2BC18F)',lineHeight:1}}>{String(i+1).padStart(2,'0')}</div>
              <div>
                <div style={{fontFamily:'var(--serif)',fontSize:26,color:'var(--paper)',marginBottom:8}}>{r.name}</div>
                <div style={{fontSize:15,color:'rgba(246,244,238,0.75)',lineHeight:1.5}}>{r.why}</div>
              </div>
            </li>
          ))}
        </ol>
        <div style={{marginTop:32,display:'flex',gap:12,flexWrap:'wrap'}}>
          <a href="contact.html" style={btnStyle('moss')}>Want help executing? Book a call →</a>
          <button onClick={() => { setAnswers({}); setShowResults(false); }} style={{...btnStyle('default'),background:'transparent',color:'var(--paper)',border:'1px solid rgba(246,244,238,0.3)'}}>Re-take</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{fontFamily:'var(--mono)',fontSize:11,letterSpacing:'0.12em',textTransform:'uppercase',color:'rgba(246,244,238,0.5)',marginBottom:24}}>5 questions · 60 seconds</div>
      <div style={{display:'flex',flexDirection:'column',gap:24}}>
        {selectorQs.map((q, i) => (
          <div key={q.id}>
            <div style={{display:'flex',gap:14,alignItems:'baseline',marginBottom:14}}>
              <span style={{fontFamily:'var(--mono)',fontSize:11,color:'var(--moss-2,#2BC18F)'}}>{String(i+1).padStart(2,'0')}</span>
              <span style={{fontSize:18,color:'var(--paper)',fontFamily:'var(--serif)'}}>{q.q}</span>
            </div>
            <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
              {q.opts.map(opt => (
                <button key={opt} onClick={() => setAnswers({...answers, [q.id]: opt})}
                  style={{
                    padding:'10px 18px',
                    borderRadius:999,
                    fontFamily:'var(--sans)',
                    fontSize:13,
                    cursor:'pointer',
                    border: answers[q.id] === opt ? '1px solid var(--moss-2,#2BC18F)' : '1px solid rgba(246,244,238,0.2)',
                    background: answers[q.id] === opt ? 'var(--moss-2,#2BC18F)' : 'transparent',
                    color: answers[q.id] === opt ? 'var(--ink)' : 'var(--paper)',
                  }}>{opt}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => setShowResults(true)} disabled={Object.keys(answers).length < selectorQs.length}
        style={{...btnStyle('moss'), marginTop:32, opacity: Object.keys(answers).length < selectorQs.length ? 0.4 : 1}}>
        See my channels →
      </button>
    </div>
  );
}

// ============ IDEAS ============
function Ideas() {
  const [niche, setNiche] = useState('');
  const [role, setRole] = useState('');
  const [loading, setLoading] = useState(false);
  const [ideas, setIdeas] = useState(null);
  const [error, setError] = useState(null);

  async function generate() {
    if (!niche) return;
    setLoading(true); setError(null);
    try {
      const prompt = `You are a LinkedIn content strategist. Generate exactly 10 specific, scroll-stopping LinkedIn post ideas for a SaaS founder.

Niche: ${niche}
Role: ${role || 'founder'}

Distribute the 10 ideas across these 3 buckets:
- Personal (4 ideas): a moment, a story, a lesson, a struggle. Specific.
- Insight (4 ideas): a contrarian take, a framework, a mistake people make in the niche.
- Work (2 ideas): show what you built or learned at work this week.

Return ONLY valid JSON in this exact shape (no prose, no markdown fences):
{"ideas": [{"bucket": "Personal", "hook": "first line of the post", "premise": "what the post is about in one sentence"}]}`;
      let text;
      if (window.claude && window.claude.complete) {
        text = await window.claude.complete(prompt);
      } else {
        // Fallback: generate niche-tailored ideas locally
        const nicheStr = niche;
        const roleStr = role || 'founder';
        const fallback = {ideas:[
          {bucket:'Personal',hook:`The day I almost quit building ${nicheStr}`,premise:`A raw story about the hardest week and what kept the ${roleStr} going.`},
          {bucket:'Personal',hook:`What nobody told me about ${nicheStr} before I started`,premise:`Honest lessons from year one that surprised the ${roleStr}.`},
          {bucket:'Personal',hook:`I made a huge mistake with our first ${nicheStr} client`,premise:`The story of a failure, what it cost, and exactly what changed after.`},
          {bucket:'Personal',hook:`The moment I knew ${nicheStr} was actually working`,premise:`A specific turning point — the metric, the message, or the call that proved it.`},
          {bucket:'Insight',hook:`Most ${nicheStr} founders are optimising the wrong thing`,premise:`A contrarian take on where attention is wasted vs. where leverage actually lives.`},
          {bucket:'Insight',hook:`The 3-step framework I use to evaluate every ${nicheStr} distribution channel`,premise:`A repeatable decision tool: budget, ICP fit, and time-to-first-signal.`},
          {bucket:'Insight',hook:`Why ${nicheStr} companies keep hiring the wrong first marketer`,premise:`The pattern: wrong hire at wrong stage, and what to look for instead.`},
          {bucket:'Insight',hook:`The ${nicheStr} content mistake that tanks LinkedIn reach`,premise:`Why generic "thought leadership" posts get punished by the algorithm — and what works.`},
          {bucket:'Work',hook:`Here's what I shipped this week in ${nicheStr} (and what I learned)`,premise:`A transparent behind-the-scenes look at one experiment or build, with numbers.`},
          {bucket:'Work',hook:`We ran an outbound campaign for a ${nicheStr} client — here's the exact sequence`,premise:`Real copy, real results, real edits — the ${roleStr}'s working notes made public.`},
        ]};
        text = JSON.stringify(fallback);
      }
      const cleaned = text.trim().replace(/^```json\s*|```$/g, '').replace(/^```\s*|```$/g, '');
      const parsed = JSON.parse(cleaned);
      setIdeas(parsed.ideas || []);
    } catch (e) {
      setError('Couldn\'t generate ideas. Try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const bucketColor = (b) => b === 'Personal' ? 'var(--forest)' : b === 'Insight' ? '#C2A23B' : '#3B7BC2';

  return (
    <div>
      <div style={{fontFamily:'var(--mono)',fontSize:11,letterSpacing:'0.12em',textTransform:'uppercase',color:'var(--muted)',marginBottom:16}}>2 inputs · AI-generated · the TDL bucket system</div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr auto',gap:12,alignItems:'end',marginBottom:24}} className="ideas-row">
        <div className="field"><label>Industry / niche</label><input value={niche} onChange={e => setNiche(e.target.value)} placeholder="e.g. HR SaaS for mid-market" /></div>
        <div className="field"><label>Your role</label><input value={role} onChange={e => setRole(e.target.value)} placeholder="e.g. founder, CTO" /></div>
        <button onClick={generate} disabled={!niche || loading} style={{...btnStyle('default'), opacity: !niche || loading ? 0.4 : 1, height: 48}}>
          {loading ? 'Generating…' : 'Generate 10 ideas →'}
        </button>
      </div>

      {error && <div style={{padding:16,background:'#FFE5E0',borderRadius:6,color:'#C25A3B',fontSize:14}}>{error}</div>}

      {!ideas && !loading && (
        <div style={{padding:32,border:'1px dashed var(--hair-strong)',borderRadius:10,textAlign:'center',color:'var(--muted)',fontFamily:'var(--serif)',fontStyle:'italic',fontSize:22}}>
          Enter your niche → get 10 specific post ideas across the TDL bucket system.
        </div>
      )}

      {loading && (
        <div style={{padding:32,textAlign:'center',color:'var(--muted)'}}>
          <div style={{fontFamily:'var(--mono)',fontSize:11,letterSpacing:'0.12em',textTransform:'uppercase'}}>Generating…</div>
        </div>
      )}

      {ideas && (
        <ol style={{listStyle:'none',padding:0,margin:0,display:'flex',flexDirection:'column',gap:12}}>
          {ideas.map((idea, i) => (
            <li key={i} style={{background:'var(--paper)',border:'1px solid var(--hair)',borderRadius:8,padding:'18px 22px',display:'grid',gridTemplateColumns:'40px 100px 1fr',gap:16,alignItems:'start'}}>
              <span style={{fontFamily:'var(--mono)',fontSize:11,color:'var(--muted)'}}>{String(i+1).padStart(2,'0')}</span>
              <span style={{fontFamily:'var(--mono)',fontSize:10,letterSpacing:'0.12em',textTransform:'uppercase',color:bucketColor(idea.bucket),fontWeight:500}}>{idea.bucket}</span>
              <div>
                <div style={{fontFamily:'var(--serif)',fontSize:20,lineHeight:1.25,marginBottom:6}}>"{idea.hook}"</div>
                <div style={{fontSize:13,color:'var(--muted)',lineHeight:1.5}}>{idea.premise}</div>
              </div>
            </li>
          ))}
        </ol>
      )}

      {ideas && (
        <div style={{borderTop:'1px solid var(--hair)',marginTop:24,paddingTop:24,display:'flex',gap:12,flexWrap:'wrap'}}>
          <a href="services.html" style={{...btnStyle('default'),background:'var(--forest)'}}>Want these written for you? See services →</a>
          <button onClick={() => setIdeas(null)} style={{...btnStyle('default'),background:'transparent',color:'var(--ink)',border:'1px solid var(--hair-strong)'}}>Generate another batch</button>
        </div>
      )}

      <style>{`
        @media (max-width:800px) { .ideas-row { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}

// Mount all three
const a = document.getElementById('auditor-app');
if (a) ReactDOM.createRoot(a).render(<Auditor />);
const s = document.getElementById('selector-app');
if (s) ReactDOM.createRoot(s).render(<Selector />);
const id = document.getElementById('ideas-app');
if (id) ReactDOM.createRoot(id).render(<Ideas />);

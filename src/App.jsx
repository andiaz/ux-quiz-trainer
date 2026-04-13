import { useState, useEffect, useCallback, useMemo } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const SEED = [
  // Research
  { id:"q1", question:"What does the 'F-pattern' describe in UX design?", options:["A layout grid system","How users typically scan web pages","A type of navigation menu","A font sizing hierarchy"], correct:1, tag:"Research", resources:[{title:"F-Shaped Pattern \u2014 NNGroup",url:"https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"}] },
  { id:"q9", question:"What does a 'card sort' help determine?", options:["Visual design preferences","Information architecture and categorization","Performance benchmarks","Color palette choices"], correct:1, tag:"Research", resources:[{title:"Card Sorting \u2014 NNGroup",url:"https://www.nngroup.com/articles/card-sorting-definition/"}] },
  { id:"q12", question:"In a usability test, what is a 'think-aloud protocol'?", options:["The moderator explains the product","Participants verbalize their thoughts while using the product","A written survey after testing","An automated testing script"], correct:1, tag:"Research", resources:[{title:"Think-Aloud Testing \u2014 NNGroup",url:"https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/"}] },
  { id:"q18", question:"What is a 'user persona'?", options:["A login avatar","A fictional representation of a target user","A privacy protection method","A type of A/B test"], correct:1, tag:"Research", resources:[{title:"Personas \u2014 NNGroup",url:"https://www.nngroup.com/articles/persona/"}] },
  { id:"q26", question:"What is 'contextual inquiry'?", options:["A survey sent by email","Observing and interviewing users in their own environment","A focus group technique","Automated analytics review"], correct:1, tag:"Research", resources:[{title:"Contextual Inquiry \u2014 NNGroup",url:"https://www.nngroup.com/articles/contextual-inquiry/"}] },
  { id:"q27", question:"What is the primary goal of a 'usability benchmark study'?", options:["To redesign the interface","To measure performance metrics against standards over time","To gather qualitative feedback","To test visual design"], correct:1, tag:"Research", resources:[{title:"Usability Benchmarking \u2014 NNGroup",url:"https://www.nngroup.com/articles/usability-benchmarking/"}] },
  { id:"q28", question:"What does 'NPS' measure?", options:["Navigation path success","Net Promoter Score \u2014 likelihood to recommend","Number of page scrolls","Network performance speed"], correct:1, tag:"Research", resources:[{title:"NPS in UX \u2014 NNGroup",url:"https://www.nngroup.com/articles/nps-ux/"}] },

  // Heuristics
  { id:"q2", question:"Which heuristic refers to keeping users informed about what's going on?", options:["Error prevention","Visibility of system status","Recognition over recall","Consistency and standards"], correct:1, tag:"Heuristics", resources:[{title:"10 Usability Heuristics \u2014 NNGroup",url:"https://www.nngroup.com/articles/ten-usability-heuristics/"}] },
  { id:"q10", question:"The 'door test' in usability refers to:", options:["Testing physical products","Whether a UI element affords its function clearly","A/B testing methodology","Security testing"], correct:1, tag:"Heuristics", resources:[{title:"Design of Everyday Things \u2014 Don Norman",url:"https://www.nngroup.com/books/design-everyday-things-revised/"}] },
  { id:"q16", question:"What is 'affordance' in UX design?", options:["The cost of a design system","A visual cue suggesting how an element can be used","The loading speed of a page","A type of user interview"], correct:1, tag:"Heuristics", resources:[{title:"Affordances \u2014 IxDF",url:"https://www.interaction-design.org/literature/topics/affordances"}] },
  { id:"q23", question:"Jakob's Law states that users:", options:["Always read every word","Prefer sites that work like other sites they know","Click the biggest button first","Never scroll below the fold"], correct:1, tag:"Heuristics", resources:[{title:"Jakob's Law \u2014 Laws of UX",url:"https://lawsofux.com/jakobs-law/"}] },
  { id:"q29", question:"What does the 'error prevention' heuristic recommend?", options:["Show detailed error messages","Design to prevent errors from occurring in the first place","Let users undo all actions","Hide error states from users"], correct:1, tag:"Heuristics", resources:[{title:"Error Prevention \u2014 NNGroup",url:"https://www.nngroup.com/articles/slips/"}] },
  { id:"q30", question:"'Recognition over recall' means:", options:["Users should memorize shortcuts","Make options visible rather than requiring users to remember them","Use recognizable brand logos","Avoid using icons"], correct:1, tag:"Heuristics", resources:[{title:"Recognition vs Recall \u2014 NNGroup",url:"https://www.nngroup.com/articles/recognition-and-recall/"}] },

  // Psychology
  { id:"q3", question:"What is 'cognitive load' in UX?", options:["Page load time","The mental effort needed to use an interface","The number of features in a product","Server processing capacity"], correct:1, tag:"Psychology", resources:[{title:"Cognitive Load \u2014 NNGroup",url:"https://www.nngroup.com/articles/minimize-cognitive-load/"}] },
  { id:"q4", question:"Fitts's Law relates to:", options:["Color contrast ratios","Time to reach a target based on size and distance","The number of choices and decision time","Typography readability"], correct:1, tag:"Psychology", resources:[{title:"Fitts's Law \u2014 IxDF",url:"https://www.interaction-design.org/literature/topics/fitts-law"}] },
  { id:"q6", question:"Hick's Law states that decision time increases with:", options:["Screen brightness","The number of choices","Font size","Animation duration"], correct:1, tag:"Psychology", resources:[{title:"Hick's Law \u2014 Laws of UX",url:"https://lawsofux.com/hicks-law/"}] },
  { id:"q14", question:"Which Gestalt principle states that nearby elements are perceived as related?", options:["Similarity","Proximity","Closure","Continuity"], correct:1, tag:"Psychology", resources:[{title:"Law of Proximity \u2014 Laws of UX",url:"https://lawsofux.com/law-of-proximity/"}] },
  { id:"q19", question:"The 'aesthetic-usability effect' means:", options:["Beautiful products are always more usable","Users perceive attractive designs as more usable","Aesthetics don't matter for usability","Form always follows function"], correct:1, tag:"Psychology", resources:[{title:"Aesthetic-Usability Effect \u2014 NNGroup",url:"https://www.nngroup.com/articles/aesthetic-usability-effect/"}] },
  { id:"q22", question:"What is 'information scent' in UX?", options:["Visual design appeal","Cues that help users predict what they'll find if they follow a path","Page load speed indicators","SEO metadata"], correct:1, tag:"Psychology", resources:[{title:"Information Scent \u2014 NNGroup",url:"https://www.nngroup.com/articles/information-scent/"}] },
  { id:"q31", question:"The 'peak-end rule' states that people judge experiences based on:", options:["The first impression only","The average of all moments","The most intense moment and the final moment","Total duration"], correct:2, tag:"Psychology", resources:[{title:"Peak-End Rule \u2014 Laws of UX",url:"https://lawsofux.com/peak-end-rule/"}] },
  { id:"q32", question:"The 'Von Restorff effect' predicts that:", options:["Similar items are grouped together","The item that stands out most is best remembered","Users prefer symmetrical layouts","Larger text is always read first"], correct:1, tag:"Psychology", resources:[{title:"Von Restorff Effect \u2014 Laws of UX",url:"https://lawsofux.com/von-restorff-effect/"}] },
  { id:"q33", question:"What is 'choice overload' (paradox of choice)?", options:["Users want more options","Too many choices lead to decision paralysis and dissatisfaction","Choices should always be limited to 2","Users always pick the first option"], correct:1, tag:"Psychology", resources:[{title:"Paradox of Choice \u2014 IxDF",url:"https://www.interaction-design.org/literature/topics/paradox-of-choice"}] },
  { id:"q34", question:"The 'serial position effect' means users best remember:", options:["Items in the middle of a list","The first and last items in a list","Only the last item","Items shown in bold"], correct:1, tag:"Psychology", resources:[{title:"Serial Position Effect \u2014 Laws of UX",url:"https://lawsofux.com/serial-position-effect/"}] },
  { id:"q35", question:"What is 'banner blindness'?", options:["A visual impairment condition","Users unconsciously ignoring banner-like content","Banners loading too slowly to see","A CSS rendering bug"], correct:1, tag:"Psychology", resources:[{title:"Banner Blindness \u2014 NNGroup",url:"https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/"}] },

  // Patterns
  { id:"q7", question:"What is 'progressive disclosure'?", options:["Showing all features at once","Gradually revealing information as needed","A loading animation technique","A pricing strategy"], correct:1, tag:"Patterns", resources:[{title:"Progressive Disclosure \u2014 NNGroup",url:"https://www.nngroup.com/articles/progressive-disclosure/"}] },
  { id:"q13", question:"What does 'above the fold' mean?", options:["Hidden navigation items","Content visible without scrolling","The header area only","Pop-up content"], correct:1, tag:"Patterns", resources:[{title:"Above the Fold \u2014 NNGroup",url:"https://www.nngroup.com/articles/page-fold-manifesto/"}] },
  { id:"q20", question:"What is a 'micro-interaction'?", options:["A very small website","A brief animation or feedback responding to user action","A one-second loading screen","A short user survey"], correct:1, tag:"Patterns", resources:[{title:"Micro-interactions \u2014 NNGroup",url:"https://www.nngroup.com/articles/microinteractions/"}] },
  { id:"q25", question:"What does 'modality' refer to in interface design?", options:["A fashionable design trend","A state where the UI requires a specific interaction before continuing","The use of dark mode","Responsive breakpoints"], correct:1, tag:"Patterns", resources:[{title:"Modal & Nonmodal Dialogs \u2014 NNGroup",url:"https://www.nngroup.com/articles/modal-nonmodal-dialog/"}] },
  { id:"q36", question:"What is a 'skeleton screen'?", options:["A wireframe document","A placeholder UI shown while content loads","A screen with no styling","An error state"], correct:1, tag:"Patterns", resources:[{title:"Skeleton Screens \u2014 NNGroup",url:"https://www.nngroup.com/articles/skeleton-screens/"}] },
  { id:"q37", question:"What is 'infinite scroll' best suited for?", options:["E-commerce checkout flows","Discovery-oriented browsing like social feeds","Form-heavy applications","Documentation sites"], correct:1, tag:"Patterns", resources:[{title:"Infinite Scrolling \u2014 NNGroup",url:"https://www.nngroup.com/articles/infinite-scrolling-tips/"}] },
  { id:"q38", question:"What is a 'breadcrumb' navigation?", options:["A cookie tracking mechanism","A trail showing the user's location in the site hierarchy","A type of hamburger menu","An animated page transition"], correct:1, tag:"Patterns", resources:[{title:"Breadcrumbs \u2014 NNGroup",url:"https://www.nngroup.com/articles/breadcrumbs/"}] },
  { id:"q39", question:"The 'hamburger menu' icon (\u2630) is often criticized because:", options:["It's too large on mobile","It hides navigation options, reducing discoverability","It can't contain enough items","It only works on iOS"], correct:1, tag:"Patterns", resources:[{title:"Hamburger Menus \u2014 NNGroup",url:"https://www.nngroup.com/articles/hamburger-menus/"}] },

  // Accessibility
  { id:"q8", question:"Which contrast ratio is the WCAG AA minimum for normal text?", options:["2:1","3:1","4.5:1","7:1"], correct:2, tag:"Accessibility", resources:[{title:"WCAG Contrast \u2014 W3C",url:"https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html"}] },
  { id:"q15", question:"What is the recommended minimum touch target size (WCAG)?", options:["24x24px","32x32px","44x44px","60x60px"], correct:2, tag:"Accessibility", resources:[{title:"Target Size \u2014 WCAG 2.2",url:"https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html"}] },
  { id:"q17", question:"What does WCAG stand for?", options:["Web Content Accessibility Guidelines","Web Color And Graphics","World Computer Access Group","Web Compliance Assessment Guide"], correct:0, tag:"Accessibility", resources:[{title:"WCAG Overview \u2014 W3C",url:"https://www.w3.org/WAI/standards-guidelines/wcag/"}] },
  { id:"q40", question:"What does 'ARIA' stand for?", options:["Accessible Rich Internet Applications","Advanced Responsive Interface Architecture","Automated Reading and Interaction API","Application Resource Integration Access"], correct:0, tag:"Accessibility", resources:[{title:"ARIA Overview \u2014 MDN",url:"https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA"}] },
  { id:"q41", question:"Why is color alone insufficient to convey information?", options:["Colors render differently on screens","Users with color vision deficiency may not distinguish them","It's a legal requirement only","Colors slow down page rendering"], correct:1, tag:"Accessibility", resources:[{title:"Use of Color \u2014 W3C",url:"https://www.w3.org/WAI/WCAG21/Understanding/use-of-color.html"}] },
  { id:"q42", question:"What is the purpose of 'skip navigation' links?", options:["To bypass repetitive navigation for keyboard/screen reader users","To skip loading animations","To hide the navigation bar","To jump to the footer"], correct:0, tag:"Accessibility", resources:[{title:"Skip Navigation \u2014 WebAIM",url:"https://webaim.org/techniques/skipnav/"}] },

  // Process
  { id:"q5", question:"What is a 'wireframe'?", options:["A high-fidelity mockup with colors","A basic structural layout of a page","A coded prototype","A user flow diagram"], correct:1, tag:"Process", resources:[{title:"Wireframing \u2014 IxDF",url:"https://www.interaction-design.org/literature/topics/wireframing"}] },
  { id:"q21", question:"In the double diamond process, what are the two diamonds?", options:["Research and Testing","Discover/Define and Develop/Deliver","Wireframe and Prototype","Ideation and Implementation"], correct:1, tag:"Process", resources:[{title:"The Double Diamond \u2014 Design Council",url:"https://www.designcouncil.org.uk/our-resources/the-double-diamond/"}] },
  { id:"q24", question:"What is the primary purpose of a design system?", options:["To make all products look identical","To provide consistent, reusable components and guidelines","To replace designers with developers","To speed up server response time"], correct:1, tag:"Process", resources:[{title:"Design Systems 101 \u2014 NNGroup",url:"https://www.nngroup.com/articles/design-systems-101/"}] },
  { id:"q43", question:"What is the difference between UI and UX?", options:["They mean the same thing","UI is the visual layer; UX is the overall experience and usability","UI is for mobile; UX is for desktop","UI is design; UX is development"], correct:1, tag:"Process", resources:[{title:"UX vs UI \u2014 NNGroup",url:"https://www.nngroup.com/articles/definition-user-experience/"}] },
  { id:"q44", question:"What is a 'design sprint'?", options:["A 5-day process to solve problems through design and prototyping","A 1-hour brainstorm session","A sprint in Agile focused only on UI","A type of hackathon"], correct:0, tag:"Process", resources:[{title:"The Design Sprint \u2014 GV",url:"https://www.gv.com/sprint/"}] },
  { id:"q45", question:"What is 'design thinking'?", options:["Only thinking about visual design","A human-centered approach to innovation with empathy, ideation, and prototyping","A synonym for brainstorming","A programming methodology"], correct:1, tag:"Process", resources:[{title:"Design Thinking \u2014 IxDF",url:"https://www.interaction-design.org/literature/topics/design-thinking"}] },

  // Ethics
  { id:"q11", question:"What is a 'dark pattern'?", options:["A dark-themed UI","A deceptive design that tricks users","A backend architecture","A low-contrast color scheme"], correct:1, tag:"Ethics", resources:[{title:"Dark Patterns \u2014 deceptive.design",url:"https://www.deceptive.design/"},{title:"Dark Patterns \u2014 NNGroup",url:"https://www.nngroup.com/articles/dark-patterns/"}] },
  { id:"q46", question:"'Confirmshaming' is a dark pattern where:", options:["Users must confirm their email","The opt-out option uses guilt-inducing language","Users are asked to confirm twice","A modal blocks the entire screen"], correct:1, tag:"Ethics", resources:[{title:"Confirmshaming \u2014 deceptive.design",url:"https://www.deceptive.design/types/confirmshaming"}] },
  { id:"q47", question:"What is 'roach motel' in dark patterns?", options:["A cheap hosting service","Easy to get into a situation but hard to get out (e.g., cancelling a subscription)","A bug tracking tool","A type of popup ad"], correct:1, tag:"Ethics", resources:[{title:"Roach Motel \u2014 deceptive.design",url:"https://www.deceptive.design/types/roach-motel"}] },
  { id:"q48", question:"What is 'ethical design'?", options:["Design that only uses open source tools","Design that respects users' rights, attention, and wellbeing","Design approved by a legal team","Design that follows brand guidelines"], correct:1, tag:"Ethics", resources:[{title:"Ethical Design \u2014 Ind.ie",url:"https://ind.ie/ethical-design/"}] },

  // Visual Design
  { id:"q49", question:"What is the '60-30-10' rule in visual design?", options:["Font size ratios","A color distribution rule: 60% dominant, 30% secondary, 10% accent","A grid column ratio","An animation timing rule"], correct:1, tag:"Visual Design", resources:[{title:"60-30-10 Color Rule \u2014 IxDF",url:"https://www.interaction-design.org/literature/article/the-60-30-10-rule"}] },
  { id:"q50", question:"What is 'visual hierarchy'?", options:["A company org chart","Arranging elements to guide users' attention by importance","The stacking order in CSS","A design team structure"], correct:1, tag:"Visual Design", resources:[{title:"Visual Hierarchy \u2014 NNGroup",url:"https://www.nngroup.com/articles/visual-hierarchy-ux-definition/"}] },
];

const SK = { questions: "qbank-v4", history: "qhist-v4" };

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function uid() { return "q" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

async function load(key, fb) {
  try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fb; } catch { return fb; }
}
async function save(key, d) {
  try { localStorage.setItem(key, JSON.stringify(d)); } catch(e) { console.error(e); }
}

// --- Export helpers ---
function generateQuizSet(questions, size) {
  const picked = shuffle(questions).slice(0, Math.min(size, questions.length));
  return picked;
}

function quizToMarkdown(qs, quizNum, showAnswers) {
  let md = `# UX Quiz${quizNum ? " #" + quizNum : ""}\n\n`;
  md += `*${qs.length} questions*\n\n---\n\n`;
  qs.forEach((q, i) => {
    md += `### ${i + 1}. ${q.question}\n\n`;
    q.options.forEach((o, j) => {
      const letter = String.fromCharCode(65 + j);
      const marker = showAnswers && j === q.correct ? ` \u2705` : "";
      md += `- **${letter}.** ${o}${marker}\n`;
    });
    md += "\n";
  });
  if (showAnswers) {
    md += "---\n\n## Answer Key\n\n";
    qs.forEach((q, i) => {
      md += `${i + 1}. **${String.fromCharCode(65 + q.correct)}** \u2014 ${q.options[q.correct]}\n`;
    });
  }
  return md;
}

function quizToHTML(qs, quizNum, showAnswers) {
  const letters = "ABCDEFGH";
  let h = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>UX Quiz${quizNum ? " #" + quizNum : ""}</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'DM Sans',sans-serif;max-width:700px;margin:0 auto;padding:40px 24px;color:#1a1a2e;line-height:1.6}
h1{font-size:28px;font-weight:800;margin-bottom:4px}
.meta{color:#888;font-size:14px;margin-bottom:32px}
.q{margin-bottom:28px;page-break-inside:avoid}
.qnum{font-size:16px;font-weight:700;margin-bottom:8px}
.opts{list-style:none;padding:0}
.opts li{padding:8px 12px;margin:4px 0;border:1px solid #e0e0e0;border-radius:8px;font-size:14px}
.opts li.correct{background:#e8f5e9;border-color:#4caf50;font-weight:600}
.letter{display:inline-block;width:24px;font-weight:700;color:#666}
hr{border:none;border-top:1px solid #eee;margin:32px 0}
.answers{margin-top:24px}
.answers h2{font-size:20px;margin-bottom:12px}
.answers p{font-size:14px;margin:4px 0}
@media print{body{padding:20px}.q{page-break-inside:avoid}}
</style></head><body>
<h1>UX Quiz${quizNum ? " #" + quizNum : ""}</h1>
<p class="meta">${qs.length} questions</p>`;

  qs.forEach((q, i) => {
    h += `<div class="q"><p class="qnum">${i + 1}. ${q.question}</p><ul class="opts">`;
    q.options.forEach((o, j) => {
      const cls = showAnswers && j === q.correct ? ' class="correct"' : "";
      h += `<li${cls}><span class="letter">${letters[j]}.</span> ${o}</li>`;
    });
    h += `</ul></div>`;
  });

  if (showAnswers) {
    h += `<hr><div class="answers"><h2>Answer Key</h2>`;
    qs.forEach((q, i) => {
      h += `<p><strong>${i + 1}. ${letters[q.correct]}</strong> \u2014 ${q.options[q.correct]}</p>`;
    });
    h += `</div>`;
  }
  h += `</body></html>`;
  return h;
}

const V = { HOME:0, QUIZ:1, RESULTS:2, EDITOR:3, STATS:4, MANAGE:5, EXPORT:6 };

export default function App() {
  const [view, setView] = useState(V.HOME);
  const [questions, setQuestions] = useState([]);
  const [history, setHistory] = useState([]);
  const [quizQs, setQuizQs] = useState([]);
  const [qi, setQi] = useState(0);
  const [sel, setSel] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [qSize, setQSize] = useState(10);
  const [loading, setLoading] = useState(true);
  const [tagF, setTagF] = useState("All");

  const [eQ, setEQ] = useState("");
  const [eOpts, setEOpts] = useState(["","","",""]);
  const [eCorr, setECorr] = useState(0);
  const [eTag, setETag] = useState("");
  const [eId, setEId] = useState(null);
  const [bulk, setBulk] = useState("");
  const [bulkMode, setBulkMode] = useState(false);
  const [msg, setMsg] = useState("");

  // Export state
  const [expCount, setExpCount] = useState(1);
  const [expSize, setExpSize] = useState(10);
  const [expAnswers, setExpAnswers] = useState(true);
  const [expTag, setExpTag] = useState("All");
  const [expMsg, setExpMsg] = useState("");
  const [expResult, setExpResult] = useState(null); // { format, content, count }

  useEffect(() => {
    (async () => {
      const q = await load(SK.questions, null);
      const h = await load(SK.history, []);
      setQuestions(q && q.length > 0 ? q : SEED);
      setHistory(h);
      setLoading(false);
    })();
  }, []);

  useEffect(() => { if (!loading) save(SK.questions, questions); }, [questions, loading]);
  useEffect(() => { if (!loading) save(SK.history, history); }, [history, loading]);

  const tags = useMemo(() => [...new Set(questions.map(q => q.tag).filter(Boolean))].sort(), [questions]);

  const startQuiz = useCallback(() => {
    let pool = questions;
    if (tagF !== "All") pool = pool.filter(q => q.tag === tagF);
    const size = Math.min(qSize, pool.length);
    if (size === 0) return;
    const mc = {};
    history.forEach(h => h.missed?.forEach(id => { mc[id] = (mc[id] || 0) + 1; }));
    const scored = pool.map(q => ({ ...q, _s: Math.random() * (1 + (mc[q.id] || 0) * 2) }));
    scored.sort((a, b) => b._s - a._s);
    const picked = scored.slice(0, size);
    setQuizQs(picked.map(q => ({ ...q, sOpts: shuffle(q.options.map((o, i) => ({ text: o, oi: i }))) })));
    setQi(0); setSel(null); setAnswers([]); setView(V.QUIZ);
  }, [questions, qSize, tagF, history]);

  const answer = (oi) => { if (sel !== null) return; setSel(oi); setAnswers(p => [...p, { qId: quizQs[qi].id, chosen: oi, correct: quizQs[qi].correct }]); };

  const next = () => {
    if (qi < quizQs.length - 1) { setQi(qi + 1); setSel(null); }
    else {
      const sc = answers.filter(a => a.chosen === a.correct).length;
      const mi = answers.filter(a => a.chosen !== a.correct).map(a => a.qId);
      setHistory(p => [...p, { date: new Date().toISOString(), score: sc, total: quizQs.length, missed: mi, tag: tagF }]);
      setView(V.RESULTS);
    }
  };

  const resetEd = () => { setEQ(""); setEOpts(["","","",""]); setECorr(0); setETag(""); setEId(null); setMsg(""); setBulkMode(false); };

  const saveQ = () => {
    if (!eQ.trim() || eOpts.filter(o => o.trim()).length < 2) { setMsg("Need a question and at least 2 options."); return; }
    const opts = eOpts.map(o => o.trim()).filter(Boolean);
    if (eCorr >= opts.length) { setMsg("Correct answer out of range."); return; }
    const q = { id: eId || uid(), question: eQ.trim(), options: opts, correct: eCorr, tag: eTag.trim() || "General" };
    if (eId) setQuestions(p => p.map(x => x.id === eId ? q : x));
    else setQuestions(p => [...p, q]);
    resetEd(); setMsg("Saved!"); setTimeout(() => setMsg(""), 1500);
  };

  const importBulk = () => {
    try {
      const arr = [].concat(JSON.parse(bulk));
      const nq = arr.map(q => ({ id: q.id || uid(), question: q.question, options: q.options, correct: q.correct ?? 0, tag: q.tag || "General", resources: q.resources || [] }));
      setQuestions(p => [...p, ...nq]); setBulk("");
      setMsg("Imported " + nq.length + " question(s)!"); setTimeout(() => setMsg(""), 2000);
    } catch { setMsg("Invalid JSON."); }
  };

  const editQ2 = (q) => {
    setEId(q.id); setEQ(q.question);
    const o = [...q.options]; while (o.length < 4) o.push("");
    setEOpts(o); setECorr(q.correct); setETag(q.tag || ""); setMsg(""); setView(V.EDITOR);
  };

  // --- Export ---
  const doExport = (format) => {
    let pool = questions;
    if (expTag !== "All") pool = pool.filter(q => q.tag === expTag);
    if (pool.length === 0) { setExpMsg("No questions in this category."); return; }
    const count = Math.max(1, Math.min(expCount, 10));
    const size = Math.min(expSize, pool.length);
    const allContent = [];

    for (let i = 0; i < count; i++) {
      const qs = generateQuizSet(pool, size);
      const num = count > 1 ? i + 1 : null;
      if (format === "md") {
        allContent.push(quizToMarkdown(qs, num, expAnswers));
      } else {
        allContent.push(quizToHTML(qs, num, expAnswers));
      }
    }
    setExpResult({ format, content: allContent, count });
    setExpMsg("");
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setExpMsg("Copied to clipboard!");
      setTimeout(() => setExpMsg(""), 2000);
    }).catch(() => {
      setExpMsg("Copy failed \u2014 try selecting manually.");
      setTimeout(() => setExpMsg(""), 2000);
    });
  };

  const downloadFile = (content, filename, type) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  };

  const openPrintPreview = (html) => {
    const w = window.open("", "_blank");
    if (w) { w.document.write(html); w.document.close(); }
    else { setExpMsg("Popup blocked \u2014 allow popups and try again."); }
  };

  const score = answers.filter(a => a.chosen === a.correct).length;
  const chartData = history.slice(-30).map((h, i) => ({ n: "" + (i + 1), pct: Math.round((h.score / h.total) * 100) }));
  const avgAll = history.length ? Math.round(history.reduce((s, h) => s + (h.score / h.total) * 100, 0) / history.length) : 0;
  const avg5 = history.length >= 5 ? Math.round(history.slice(-5).reduce((s, h) => s + (h.score / h.total) * 100, 0) / 5) : avgAll;
  const tagStats = {};
  history.forEach(h => { const t = h.tag || "All"; if (!tagStats[t]) tagStats[t] = { c: 0, t: 0 }; tagStats[t].c += h.score; tagStats[t].t += h.total; });

  if (loading) return <div style={S.center}><p style={{ color: "#6ee7b7" }}>Loading...</p></div>;

  return (
    <div style={S.app}>
      <header style={S.hdr}>
        <div style={S.hdrIn}>
          <button onClick={() => { setView(V.HOME); resetEd(); }} style={S.logo}>
            <span style={{ color: "#6ee7b7" }}>{"\u25C6"}</span> Quiz Trainer
          </button>
          <span style={S.badge}>{questions.length} Q's</span>
        </div>
      </header>

      <main style={S.main}>
        {/* HOME */}
        {view === V.HOME && (
          <div>
            <div style={S.hero}>
              <h1 style={S.heroT}>Train your<br/>UX knowledge</h1>
              <p style={S.sub}>{questions.length} questions {"\u00B7"} {history.length} quizzes taken</p>
            </div>
            <div style={S.card}>
              <label style={S.label}>Questions per quiz</label>
              <div style={S.row}>
                {[5, 10, 15, 20].map(n => (
                  <button key={n} onClick={() => setQSize(n)} style={{ ...S.chip, ...(qSize === n ? S.chipOn : {}) }}>{n}</button>
                ))}
              </div>
              <label style={{ ...S.label, marginTop: 16 }}>Category</label>
              <div style={{ ...S.row, flexWrap: "wrap" }}>
                <button onClick={() => setTagF("All")} style={{ ...S.tag, ...(tagF === "All" ? S.tagOn : {}) }}>All</button>
                {tags.map(t => (
                  <button key={t} onClick={() => setTagF(t)} style={{ ...S.tag, ...(tagF === t ? S.tagOn : {}) }}>{t}</button>
                ))}
              </div>
              <button onClick={startQuiz} style={S.pri}>Start Quiz {"\u2192"}</button>
            </div>
            <div style={S.navG}>
              <button onClick={() => { resetEd(); setView(V.EDITOR); }} style={S.navC}><span style={S.navI}>+</span><span style={S.navL}>Add</span></button>
              <button onClick={() => setView(V.MANAGE)} style={S.navC}><span style={S.navI}>{"\u2261"}</span><span style={S.navL}>Manage</span></button>
              <button onClick={() => setView(V.STATS)} style={S.navC}><span style={S.navI}>{"\u2197"}</span><span style={S.navL}>Stats</span></button>
              <button onClick={() => setView(V.EXPORT)} style={S.navC}><span style={S.navI}>{"\u21E9"}</span><span style={S.navL}>Export</span></button>
            </div>
          </div>
        )}

        {/* QUIZ */}
        {view === V.QUIZ && quizQs.length > 0 && (
          <div key={qi}>
            <div style={S.pbar}><div style={{ ...S.pfill, width: ((qi + 1) / quizQs.length * 100) + "%" }} /></div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
              <span style={S.sub2}>{qi + 1} / {quizQs.length}</span>
              {quizQs[qi].tag && <span style={S.qtag}>{quizQs[qi].tag}</span>}
            </div>
            <h2 style={S.qtext}>{quizQs[qi].question}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {quizQs[qi].sOpts.map((opt, i) => {
                const isSel = sel === opt.oi;
                const isCorr = opt.oi === quizQs[qi].correct;
                const done = sel !== null;
                let st = { ...S.optBtn };
                if (done && isCorr) st = { ...st, borderColor: "#34d399", background: "rgba(52,211,153,0.12)", color: "#6ee7b7" };
                else if (done && isSel && !isCorr) st = { ...st, borderColor: "#ef4444", background: "rgba(239,68,68,0.1)", color: "#fca5a5" };
                else if (done) st = { ...st, opacity: 0.4 };
                return (
                  <button key={i} onClick={() => answer(opt.oi)} style={st} disabled={done}>
                    <span style={S.optL}>{String.fromCharCode(65 + i)}</span>
                    <span style={{ fontSize: 15, lineHeight: 1.4 }}>{opt.text}</span>
                  </button>
                );
              })}
            </div>
            {sel !== null && (
              <button onClick={next} style={S.pri}>{qi < quizQs.length - 1 ? "Next \u2192" : "See Results \u2192"}</button>
            )}
          </div>
        )}

        {/* RESULTS */}
        {view === V.RESULTS && (
          <div style={{ textAlign: "center", paddingTop: 30 }}>
            <div style={{ display: "inline-flex", alignItems: "baseline", gap: 2 }}>
              <span style={{ fontSize: 64, fontWeight: 800, color: "#6ee7b7", letterSpacing: -2 }}>{score}</span>
              <span style={{ fontSize: 28, color: "#555", fontWeight: 600 }}>/{answers.length}</span>
            </div>
            <p style={{ fontSize: 18, color: "#aaa", marginBottom: 30 }}>{Math.round((score / answers.length) * 100)}% correct</p>
            {answers.some(a => a.chosen !== a.correct) && (
              <div style={{ textAlign: "left", marginTop: 20 }}>
                <h3 style={S.secT}>Review missed</h3>
                {answers.filter(a => a.chosen !== a.correct).map((a, i) => {
                  const q = quizQs.find(x => x.id === a.qId);
                  return q ? (
                    <div key={i} style={S.mcard}>
                      <p style={{ fontSize: 14, color: "#ddd", margin: 0, marginBottom: 6 }}>{q.question}</p>
                      <p style={{ fontSize: 13, color: "#6ee7b7", margin: 0, fontWeight: 600 }}>{"\u2713"} {q.options[q.correct]}</p>
                      {q.resources && q.resources.length > 0 && (
                        <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                          <p style={{ fontSize: 11, color: "#777", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600 }}>Study this</p>
                          {q.resources.map((r, ri) => (
                            <a key={ri} href={r.url} target="_blank" rel="noopener noreferrer" style={S.resLink}>
                              <span style={S.resArrow}>{"\u2197"}</span> {r.title}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : null;
                })}
              </div>
            )}
            {answers.every(a => a.chosen === a.correct) && (
              <div style={{ ...S.mcard, textAlign: "center", marginTop: 20 }}>
                <p style={{ fontSize: 16, color: "#6ee7b7", margin: 0, fontWeight: 700 }}>Perfect score! Nothing to review.</p>
              </div>
            )}
            <div style={{ marginTop: 24 }}>
              <button onClick={startQuiz} style={S.pri}>Retry {"\u2192"}</button>
              <button onClick={() => setView(V.HOME)} style={S.sec}>{"\u2190"} Home</button>
            </div>
          </div>
        )}

        {/* EDITOR */}
        {view === V.EDITOR && (
          <div>
            <h2 style={S.title}>{eId ? "Edit Question" : "Add New Question"}</h2>
            {!bulkMode ? (
              <>
                <label style={S.label}>Question</label>
                <textarea value={eQ} onChange={e => setEQ(e.target.value)} style={S.ta} rows={3} placeholder="Type your question here..." />
                <label style={S.label}>Options (min 2)</label>
                {eOpts.map((o, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
                    <button onClick={() => setECorr(i)} style={{ ...S.dot, ...(eCorr === i ? S.dotOn : {}) }}>
                      {eCorr === i ? "\u2713" : String.fromCharCode(65 + i)}
                    </button>
                    <input value={o} onChange={e => { const n = [...eOpts]; n[i] = e.target.value; setEOpts(n); }} style={S.inp} placeholder={"Option " + String.fromCharCode(65 + i)} />
                  </div>
                ))}
                <p style={{ fontSize: 12, color: "#666", margin: "2px 0 16px" }}>Tap a letter to mark correct answer</p>
                <label style={S.label}>Category tag</label>
                <input value={eTag} onChange={e => setETag(e.target.value)} style={S.inpFull} placeholder="e.g. Accessibility, Psychology..." />
                <button onClick={saveQ} style={S.pri}>{eId ? "Update" : "Add Question"}</button>
                {!eId && <button onClick={() => setBulkMode(true)} style={S.link}>Or import JSON bulk {"\u2192"}</button>}
              </>
            ) : (
              <>
                <label style={S.label}>Paste JSON array</label>
                <textarea value={bulk} onChange={e => setBulk(e.target.value)} style={{ ...S.ta, fontFamily: "monospace", fontSize: 13 }} rows={8} placeholder={'[\n  {\n    "question": "...",\n    "options": ["A","B","C","D"],\n    "correct": 0,\n    "tag": "Category"\n  }\n]'} />
                <button onClick={importBulk} style={S.pri}>Import</button>
                <button onClick={() => setBulkMode(false)} style={S.link}>{"\u2190"} Back to single entry</button>
              </>
            )}
            {msg && <p style={{ textAlign: "center", color: "#6ee7b7", fontSize: 14, fontWeight: 600, marginTop: 12 }}>{msg}</p>}
            <button onClick={() => { resetEd(); setView(V.HOME); }} style={S.sec}>{"\u2190"} Back</button>
          </div>
        )}

        {/* MANAGE */}
        {view === V.MANAGE && (
          <div>
            <h2 style={S.title}>Question Bank</h2>
            <p style={S.sub}>{questions.length} questions</p>
            <div style={{ marginTop: 16, maxHeight: 450, overflowY: "auto" }}>
              {questions.map((q, i) => (
                <div key={q.id} style={S.mrow}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, minWidth: 0 }}>
                    <span style={{ fontSize: 12, color: "#555", fontWeight: 700, width: 24, flexShrink: 0 }}>{i + 1}</span>
                    <span style={{ fontSize: 13, color: "#ccc", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {q.question.length > 55 ? q.question.slice(0, 55) + "\u2026" : q.question}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                    <button onClick={() => editQ2(q)} style={S.sm}>Edit</button>
                    <button onClick={() => setQuestions(p => p.filter(x => x.id !== q.id))} style={{ ...S.sm, color: "#e05555" }}>Del</button>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => { setQuestions(SEED); setHistory([]); }} style={{ ...S.link, color: "#e05555", marginTop: 20 }}>Reset to seed data</button>
            <button onClick={() => setView(V.HOME)} style={S.sec}>{"\u2190"} Back</button>
          </div>
        )}

        {/* EXPORT */}
        {view === V.EXPORT && (
          <div>
            <h2 style={S.title}>Export Quizzes</h2>
            <p style={{ ...S.sub, marginBottom: 20 }}>Generate random quizzes you can copy or print</p>

            {!expResult ? (
              <>
                <label style={S.label}>Number of quizzes</label>
                <div style={S.row}>
                  {[1, 2, 3, 5].map(n => (
                    <button key={n} onClick={() => setExpCount(n)} style={{ ...S.chip, ...(expCount === n ? S.chipOn : {}) }}>{n}</button>
                  ))}
                </div>

                <label style={{ ...S.label, marginTop: 16 }}>Questions per quiz</label>
                <div style={S.row}>
                  {[5, 10, 15, 20].map(n => (
                    <button key={n} onClick={() => setExpSize(n)} style={{ ...S.chip, ...(expSize === n ? S.chipOn : {}) }}>{n}</button>
                  ))}
                </div>

                <label style={{ ...S.label, marginTop: 16 }}>Category</label>
                <div style={{ ...S.row, flexWrap: "wrap" }}>
                  <button onClick={() => setExpTag("All")} style={{ ...S.tag, ...(expTag === "All" ? S.tagOn : {}) }}>All</button>
                  {tags.map(t => (
                    <button key={t} onClick={() => setExpTag(t)} style={{ ...S.tag, ...(expTag === t ? S.tagOn : {}) }}>{t}</button>
                  ))}
                </div>

                <label style={{ ...S.label, marginTop: 16 }}>Include answer key?</label>
                <div style={S.row}>
                  <button onClick={() => setExpAnswers(true)} style={{ ...S.chip, ...(expAnswers ? S.chipOn : {}) }}>Yes</button>
                  <button onClick={() => setExpAnswers(false)} style={{ ...S.chip, ...(!expAnswers ? S.chipOn : {}) }}>No</button>
                </div>

                <div style={{ marginTop: 24, display: "flex", gap: 10 }}>
                  <button onClick={() => doExport("md")} style={{ ...S.pri, flex: 1, marginTop: 0 }}>
                    Generate Markdown
                  </button>
                  <button onClick={() => doExport("html")} style={{ ...S.pri, flex: 1, marginTop: 0, background: "#93c5fd", color: "#0d0d1a" }}>
                    Generate for Print
                  </button>
                </div>

                {expMsg && <p style={{ textAlign: "center", color: "#6ee7b7", fontSize: 14, fontWeight: 600, marginTop: 12 }}>{expMsg}</p>}
              </>
            ) : (
              <>
                <p style={{ color: "#6ee7b7", fontSize: 14, fontWeight: 600, marginBottom: 16 }}>
                  {expResult.count} quiz{expResult.count > 1 ? "zes" : ""} generated as {expResult.format === "md" ? "Markdown" : "HTML"}
                </p>

                {expResult.content.map((content, i) => (
                  <div key={i} style={{ marginBottom: 16 }}>
                    {expResult.count > 1 && (
                      <p style={{ fontSize: 13, color: "#aaa", fontWeight: 600, marginBottom: 6 }}>Quiz {i + 1}</p>
                    )}

                    {expResult.format === "md" ? (
                      <>
                        <div style={{ position: "relative" }}>
                          <pre style={S.exportPre}>{content}</pre>
                          <button onClick={() => copyToClipboard(content)} style={S.copyBtn}>Copy</button>
                        </div>
                        <button onClick={() => downloadFile(content, `ux-quiz${expResult.count > 1 ? "-" + (i+1) : ""}.md`, "text/markdown")} style={{ ...S.sec, marginTop: 8, fontSize: 13 }}>
                          {"\u21E9"} Download .md file
                        </button>
                      </>
                    ) : (
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <button onClick={() => openPrintPreview(content)} style={{ ...S.pri, flex: 1, marginTop: 0, fontSize: 14 }}>
                          Open Preview {"\u2197"}
                        </button>
                        <button onClick={() => downloadFile(content, `ux-quiz${expResult.count > 1 ? "-" + (i+1) : ""}.html`, "text/html")} style={{ ...S.sec, flex: 0, marginTop: 0, padding: "12px 16px", whiteSpace: "nowrap" }}>
                          {"\u21E9"} .html
                        </button>
                        <button onClick={() => copyToClipboard(content)} style={{ ...S.sec, flex: 0, marginTop: 0, padding: "12px 16px", whiteSpace: "nowrap" }}>
                          Copy
                        </button>
                      </div>
                    )}
                  </div>
                ))}

                {expMsg && <p style={{ textAlign: "center", color: "#6ee7b7", fontSize: 14, fontWeight: 600, marginTop: 8 }}>{expMsg}</p>}
                <button onClick={() => setExpResult(null)} style={S.pri}>
                  {"\u2190"} Generate more
                </button>
              </>
            )}
            <button onClick={() => { setExpResult(null); setView(V.HOME); }} style={S.sec}>{"\u2190"} Back</button>
          </div>
        )}

        {/* STATS */}
        {view === V.STATS && (
          <div>
            <h2 style={S.title}>Your Progress</h2>
            {history.length === 0 ? <p style={S.sub}>Take a quiz to see stats.</p> : (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 8 }}>
                  {[[avgAll, "All-time avg"], [avg5, "Last 5 avg"], [history.length, "Quizzes"]].map(([v, l], i) => (
                    <div key={i} style={S.statC}>
                      <span style={{ fontSize: 28, fontWeight: 800, color: "#6ee7b7", letterSpacing: -1 }}>{v}{i < 2 ? "%" : ""}</span>
                      <span style={{ fontSize: 12, color: "#777", marginTop: 4 }}>{l}</span>
                    </div>
                  ))}
                </div>
                {chartData.length > 1 && (
                  <div style={{ marginTop: 24, padding: "16px 0", background: "rgba(255,255,255,0.03)", borderRadius: 16, border: "1px solid rgba(255,255,255,0.06)" }}>
                    <ResponsiveContainer width="100%" height={200}>
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="gfill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#6ee7b7" stopOpacity={0.3} />
                            <stop offset="100%" stopColor="#6ee7b7" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                        <XAxis dataKey="n" tick={{ fill: "#888", fontSize: 11 }} />
                        <YAxis domain={[0, 100]} tick={{ fill: "#888", fontSize: 11 }} tickFormatter={v => v + "%"} />
                        <Tooltip contentStyle={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#fff" }} />
                        <Area type="monotone" dataKey="pct" stroke="#6ee7b7" strokeWidth={2.5} fill="url(#gfill)" dot={{ fill: "#6ee7b7", r: 3 }} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                )}
                {Object.keys(tagStats).length > 0 && (
                  <div style={{ marginTop: 24 }}>
                    <h3 style={S.secT}>By Category</h3>
                    {Object.entries(tagStats).map(([tag, s]) => {
                      const pct = Math.round((s.c / s.t) * 100);
                      return (
                        <div key={tag} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                          <span style={{ fontSize: 13, color: "#aaa", width: 90, flexShrink: 0 }}>{tag}</span>
                          <div style={{ flex: 1, height: 8, borderRadius: 4, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                            <div style={{ height: "100%", borderRadius: 4, background: "linear-gradient(90deg, #6ee7b7, #34d399)", width: pct + "%", transition: "width .3s" }} />
                          </div>
                          <span style={{ fontSize: 13, fontWeight: 700, color: "#6ee7b7", width: 40, textAlign: "right" }}>{pct}%</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}
            <button onClick={() => setView(V.HOME)} style={S.sec}>{"\u2190"} Back</button>
          </div>
        )}
      </main>
    </div>
  );
}

const S = {
  app: { minHeight: "100vh", background: "#0d0d1a", color: "#eee", fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif" },
  center: { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#0d0d1a" },
  hdr: { position: "sticky", top: 0, zIndex: 10, background: "rgba(13,13,26,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.06)" },
  hdrIn: { maxWidth: 640, margin: "0 auto", padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  logo: { background: "none", border: "none", color: "#fff", fontSize: 18, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, padding: 0, fontFamily: "inherit" },
  badge: { fontSize: 13, color: "#888", background: "rgba(255,255,255,0.06)", padding: "4px 10px", borderRadius: 20 },
  main: { maxWidth: 640, margin: "0 auto", padding: "20px 20px 60px" },
  hero: { textAlign: "center", padding: "30px 0 20px" },
  heroT: { fontSize: 32, fontWeight: 800, lineHeight: 1.15, margin: 0, letterSpacing: "-0.5px", background: "linear-gradient(135deg, #fff 40%, #6ee7b7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  sub: { color: "#888", fontSize: 14, marginTop: 10 },
  sub2: { fontSize: 13, color: "#888", fontWeight: 600 },
  card: { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 24, marginTop: 16 },
  label: { display: "block", fontSize: 12, fontWeight: 600, color: "#aaa", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 8 },
  row: { display: "flex", gap: 8 },
  chip: { flex: 1, padding: "10px 0", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, background: "rgba(255,255,255,0.04)", color: "#ccc", fontSize: 15, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", transition: "all .15s" },
  chipOn: { background: "#6ee7b7", color: "#0d0d1a", borderColor: "#6ee7b7" },
  tag: { padding: "6px 14px", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, background: "transparent", color: "#aaa", fontSize: 13, cursor: "pointer", fontFamily: "inherit" },
  tagOn: { background: "rgba(110,231,183,0.15)", color: "#6ee7b7", borderColor: "rgba(110,231,183,0.3)" },
  pri: { width: "100%", padding: "14px 0", border: "none", borderRadius: 12, background: "#6ee7b7", color: "#0d0d1a", fontSize: 16, fontWeight: 700, cursor: "pointer", marginTop: 20, fontFamily: "inherit", letterSpacing: "-0.2px" },
  sec: { width: "100%", padding: "12px 0", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, background: "transparent", color: "#aaa", fontSize: 14, fontWeight: 500, cursor: "pointer", marginTop: 12, fontFamily: "inherit" },
  link: { display: "block", textAlign: "center", background: "none", border: "none", color: "#6ee7b7", fontSize: 13, cursor: "pointer", marginTop: 12, fontFamily: "inherit", padding: 4 },
  navG: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10, marginTop: 20 },
  navC: { display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "20px 8px", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, background: "rgba(255,255,255,0.03)", cursor: "pointer", fontFamily: "inherit" },
  navI: { fontSize: 24, color: "#6ee7b7" },
  navL: { fontSize: 12, color: "#aaa", fontWeight: 500 },
  pbar: { height: 4, borderRadius: 2, background: "rgba(255,255,255,0.08)", overflow: "hidden" },
  pfill: { height: "100%", background: "#6ee7b7", borderRadius: 2, transition: "width .3s" },
  qtag: { fontSize: 12, color: "#6ee7b7", background: "rgba(110,231,183,0.1)", padding: "3px 10px", borderRadius: 20 },
  qtext: { fontSize: 22, fontWeight: 700, lineHeight: 1.35, marginTop: 24, marginBottom: 24, letterSpacing: "-0.3px" },
  optBtn: { display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", border: "1px solid rgba(255,255,255,0.04)", borderRadius: 14, background: "rgba(255,255,255,0.05)", cursor: "pointer", textAlign: "left", fontFamily: "inherit", color: "#ddd", transition: "all .15s", width: "100%", boxSizing: "border-box" },
  optL: { width: 30, height: 30, borderRadius: 8, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 },
  secT: { fontSize: 14, fontWeight: 600, color: "#aaa", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 12 },
  mcard: { padding: "14px 16px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, marginBottom: 8 },
  title: { fontSize: 24, fontWeight: 800, marginBottom: 20, letterSpacing: "-0.3px" },
  ta: { width: "100%", padding: "12px 14px", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, background: "rgba(255,255,255,0.06)", color: "#eee", fontSize: 15, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box", marginBottom: 16, outline: "none" },
  inpFull: { width: "100%", padding: "12px 14px", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, background: "rgba(255,255,255,0.06)", color: "#eee", fontSize: 15, fontFamily: "inherit", boxSizing: "border-box", marginBottom: 16, outline: "none" },
  inp: { flex: 1, padding: "10px 14px", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, background: "rgba(255,255,255,0.04)", color: "#eee", fontSize: 14, fontFamily: "inherit", outline: "none" },
  dot: { width: 36, height: 36, borderRadius: 10, border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.04)", color: "#888", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 14, fontWeight: 700, fontFamily: "inherit", flexShrink: 0 },
  dotOn: { background: "#6ee7b7", borderColor: "#6ee7b7", color: "#0d0d1a" },
  mrow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", borderBottom: "1px solid rgba(255,255,255,0.05)", gap: 8 },
  sm: { padding: "4px 10px", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, background: "transparent", color: "#aaa", fontSize: 12, cursor: "pointer", fontFamily: "inherit" },
  statC: { display: "flex", flexDirection: "column", alignItems: "center", padding: "18px 8px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14 },
  resLink: { display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#93c5fd", textDecoration: "none", padding: "5px 0", lineHeight: 1.3 },
  resArrow: { fontSize: 14, flexShrink: 0, color: "#60a5fa" },
  exportPre: { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 16, fontSize: 12, color: "#ccc", fontFamily: "monospace", whiteSpace: "pre-wrap", wordBreak: "break-word", maxHeight: 300, overflowY: "auto", lineHeight: 1.5 },
  copyBtn: { position: "absolute", top: 8, right: 8, padding: "6px 14px", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, background: "rgba(13,13,26,0.9)", color: "#6ee7b7", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" },
};

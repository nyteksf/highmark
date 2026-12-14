import { useRef, useState, useId } from 'react';
import { itIntelligence as d } from '../data/industryIntelligence.js';
import '../styles/industry-intelligence.css';

const money = (m, digits=1) => `$${(m/1000).toFixed(digits)}B`;
const change = (a,b) => `${a>=b?'+':''}${((a/b-1)*100).toFixed(1)}%`;
const latest = d.annual.at(-1).amount;
const prior = d.annual.at(-2).amount;
const cyber = d.cyber.at(-1).amount;
const slides = [
  {title:'The advantage of timing.',label:'Annual investment',metric:money(latest),caption:'FY2027 proposed civilian IT spending',source:'Chart 5-2',rows:d.annual.slice(-5).map(x=>[String(x.year),x.amount]),overview:'Across these five years, civilian federal IT investment has remained substantial, with the proposed FY2027 budget exceeding $75 billion. Begin to look at that investment in the context of the business you have already built, the expertise you have developed and the competitive advantages you have earned. A budget signals potential demand, not guaranteed contract opportunities.',focus:'Give your next bidding cycle a head start. Identify the pursuits that deserve your resources before committing time and money to a proposal. Highmark evaluates acquisition forecasts, historical awards and solicitation requirements against your capabilities to help you make those decisions.',scope:'Civilian IT budget series, FY2017–2027. Nominal dollars; FY2027 is proposed. Excludes military IT. Not contract obligations.'},
  {title:'The advantage of focus.',label:'Agency priorities',metric:money(d.agencies.slice(0,3).reduce((a,x)=>a+x[1],0)),caption:'FY2027 proposed IT spending at the three largest civilian agencies',source:'Table 5-4',rows:d.agencies.slice(0,6),overview:'Veterans Affairs, Homeland Security and Health and Human Services account for approximately 44% of proposed FY2027 civilian IT investment. The largest budgets establish the scale of the marketplace, not the best buyers for your business. Look beyond the totals and begin to identify which agencies actually purchase what your company provides. That is where a more commercially focused strategy begins.',focus:'Direct your business development resources toward a more focused pipeline, rather than asking your team to search everywhere. Highmark evaluates buying patterns, programs and acquisition channels against your capabilities. Budget size alone does not establish accessible opportunity.',scope:'Estimated civilian agency IT spending for FY2027. Includes spending that may never become a commercial procurement.'},
  {title:'The advantage of specialization.',label:'Cybersecurity',metric:money(cyber,2),caption:'FY2027 estimated civilian cybersecurity spending',source:'Tables 5-5 and 5-6',rows:d.cyberFunctions,overview:`Civilian cybersecurity funding is ${change(cyber,d.cyber[1].amount)} against the FY2026 figure. Protect and Detect are the largest reported framework functions among civilian CFO Act agencies. Notice where those priorities intersect with expertise your team already possesses. Even within a category with lower proposed funding, a well-qualified pursuit can be more commercially relevant than the overall direction of spending.`,focus:'Put your existing technical expertise to work in a more focused federal pursuit strategy. Highmark evaluates security requirements against your qualifications, capacity and solicitation terms to identify pursuits worth your resources.',scope:'Headline: all reporting civilian agencies (Table 5-5). Bars: FY2027 civilian CFO Act agencies only, NIST functions (Table 5-6). Do not add cyber totals to IT totals.'}
];
function Bars({rows}) {
  const max=Math.max(...rows.map(r=>r[1]));
  return <div className="hm-intel-bars">{rows.map(([name,value])=><div key={name} className="hm-intel-bar"><div><span>{name}</span><strong>{money(value,2)}</strong></div><span className="hm-intel-track" aria-hidden="true"><span style={{width:`${value/max*100}%`}} /></span></div>)}</div>;
}
function OpportunitySlide({slide,index,image}) {
  const [tab,setTab]=useState(0);
  const id=useId();
  const tabs=['Market data','Commercial context','Highmark approach'];
  function keys(e,i){let n;if(e.key==='ArrowRight')n=(i+1)%3;else if(e.key==='ArrowLeft')n=(i+2)%3;else if(e.key==='Home')n=0;else if(e.key==='End')n=2;else return;e.preventDefault();e.stopPropagation();setTab(n);document.getElementById(`${id}-tab-${n}`)?.focus();}
  return <article className="hm-intel-slide" aria-label={slide.label}>
    <div className="hm-intel-photo" style={{backgroundImage:index===0&&image?`linear-gradient(0deg,rgba(0,0,0,.9),rgba(0,0,0,.3)),url("${image}")`:undefined}}>
      <span className="hm-intel-index">0{index+1}. / {slide.label}</span>
      <div><h3>{slide.title}</h3><div className="hm-intel-big">{slide.metric}</div><p>{slide.caption}</p></div>
    </div>
    <div className="hm-intel-info">
      <div className="hm-intel-tabs" role="tablist" aria-label={`${slide.label} information`}>{tabs.map((name,i)=><button type="button" key={name} id={`${id}-tab-${i}`} role="tab" aria-selected={tab===i} aria-controls={`${id}-panel`} tabIndex={tab===i?0:-1} onClick={()=>setTab(i)} onKeyDown={e=>keys(e,i)}>{name}</button>)}</div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${tab}`} tabIndex={0} className="hm-intel-panel">
        {tab===0?<><Bars rows={slide.rows}/><p className="hm-intel-data-context">{slide.overview}</p></>:<><h4>{tabs[tab]}</h4><p>{tab===1?slide.overview:slide.focus}</p></>}
      </div>
      <div className="hm-intel-source"><p>{slide.scope}</p><a href={d.source} target="_blank" rel="noreferrer">OMB FY2027 · {slide.source} ↗</a></div>
    </div>
  </article>;
}
export default function IndustryIntelligence({industry,image}) {
  const track=useRef(null);
  const [active,setActive]=useState(0);
  if(industry!=='it')return null;
  function move(i){const el=track.current;const child=el?.children[i];if(!child)return;el.scrollTo({left:child.offsetLeft,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
  function sync(){const el=track.current;if(!el)return;if(el.scrollWidth-el.clientWidth-el.scrollLeft<3){setActive(slides.length-1);return;}const distances=Array.from(el.children).map(c=>Math.abs(c.offsetLeft-el.scrollLeft));setActive(distances.indexOf(Math.min(...distances)));}
  return <>
    <section id="industry-market-intelligence" className="hm-intel-overview" aria-labelledby="hm-intel-title">
      <div className="hm-intel-kicker">01. / Federal market intelligence</div>
      <h2 id="hm-intel-title">Your next major customer<br/>may not be another business.</h2>
      <div className="hm-intel-intro"><p>As you look at the figures below, consider how much of this marketplace your company has actively explored, and how much may have seemed beyond your reach...</p><p className="hm-intel-pivot">Until a moment just like this.</p></div>
      <div className="hm-intel-stat-grid">
        <div><strong>{money(latest)}</strong><p>FY2027 proposed civilian IT investment</p><p className="hm-intel-meaning">Begin to see this investment in terms of the capabilities your business already possesses. You may not need a new line of business. You may need a new market for the business you have.</p></div>
        <div><strong>{change(latest,prior)}</strong><p>Change from FY2026 budget figure</p><p className="hm-intel-meaning">Give your business the benefit of preparation. The proposed increase is a reason to investigate relevant acquisition plans well before solicitations appear.</p></div>
        <div><strong>{money(cyber,2)}</strong><p>FY2027 estimated civilian cybersecurity spending</p><p className="hm-intel-meaning">Recognize the potential commercial value of the specialized expertise already within your organization. The significance of this figure is not its size alone, but where your particular expertise might fit within it.</p></div>
      </div>
      <div className="hm-intel-capture-context"><p>As you consider the year ahead, imagine the difference between discovering a requirement when it is advertised and instead being prepared to compete when it arrives.</p><p>Now also imagine the <em>right</em> contracting officers, small business specialists and agency decision-makers already being familiar with your company, its capabilities and the value it could bring to their mission.</p><p>How differently might your next proposal be received when the people evaluating it already understand the expertise and capabilities your company brings to the table?</p><p>Your proposal should not be the government's first introduction to your business. It could be the continuation of a conversation that began months earlier.</p><p className="hm-intel-capture-note">Early engagement through appropriate market research and industry outreach can inform preparation. Proposals remain subject to the published evaluation criteria.</p></div>
      <div className="hm-intel-history"><h3>While you have been building your business, another marketplace has been developing alongside it.</h3><p className="hm-intel-chart-context">Put the past decade in perspective. While your business has been developing its capabilities, civilian federal IT investment has grown substantially in nominal terms. There is value in exploring where that established marketplace intersects with your ambitions today.</p><div className="hm-intel-chart" aria-label="Civilian IT spending, billions of dollars">{d.annual.map(({year,amount})=><div className={`hm-intel-column ${year===2027?'proposed':''}`} key={year}><strong>{money(amount)}</strong><span className="hm-intel-column-bar" style={{height:`${amount/80000*100}%`}}/><span>{year}</span></div>)}</div></div>
      <div className="hm-intel-history-close"><strong>{change(latest,d.annual[0].amount)}</strong><div><p>Nominal change from FY2017 to the proposed FY2027 budget.</p><h3>Make the next chapter of your growth a deliberate one.</h3></div></div>
      <p className="hm-intel-note">Source: <a href={d.source} target="_blank" rel="noreferrer">OMB FY2027 Analytical Perspectives, Chart 5-2 and Table 5-5 ↗</a>. Nominal dollars, budget publication series; FY2027 proposed. Civilian spending excludes military IT and is not equivalent to contract obligations.</p>
    </section>
    <section className="hm-intel-opportunities" aria-labelledby="hm-intel-op-title">
      <div className="hm-intel-heading"><div><div className="hm-intel-kicker">02. / Market composition</div><h2 id="hm-intel-op-title">Some of your next customers may already be in plain sight.</h2></div><div className="hm-intel-controls"><span aria-live="polite">0{active+1} / 03</span><button type="button" disabled={active===0} onClick={()=>move(active-1)} aria-label="Previous market panel">←</button><button type="button" disabled={active===2} onClick={()=>move(active+1)} aria-label="Next market panel">→</button></div></div>
      <div className="hm-intel-scroll-hint" aria-hidden="true"><span>Explore the market</span><span>Scroll sideways <span className="hm-intel-side-arrow">→</span></span></div>
      <div ref={track} className="hm-intel-carousel" onScroll={sync} tabIndex={0} aria-label="Market intelligence panels" onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(Math.max(0,Math.min(2,active+(e.key==='ArrowRight'?1:-1))));}}}>{slides.map((slide,index)=><OpportunitySlide key={slide.label} {...{slide,index,image}}/>)}</div>
      <div className="hm-intel-history" style={{marginTop:"clamp(36px, 4vw, 80px)", marginRight:"3.2vw"}}>
        <h3>Agencies with the biggest budgets aren't necessarily your firm's biggest opportunities.</h3>
        <div className="hm-intel-capture-context" style={{borderTop:0,paddingTop:0,marginBottom:0}}>
          <p>As you familiarize yourself with the figures above, recognize that the agencies spending the most on information technology are not necessarily the agencies that represent the greatest commercial potential for your particular business.</p>
          <p>Begin instead to identify the federal buyers whose requirements most closely align with your existing capabilities, qualifications and competitive advantages. It is within that intersection that some of your most commercially attractive opportunities may emerge.</p>
          <p>Imagine concentrating your business development efforts where demand for your particular expertise is established, competition is more favorable and your existing qualifications carry the greatest strategic value.</p>
          <p>Knowing where the government spends its money is informative. Knowing where your business is best positioned to compete for it is intelligence.</p>
          <p><strong>That distinction is where Highmark comes in.</strong></p>
        </div>
      </div>
    </section>
    <section className="hm-intel-position" aria-labelledby="hm-intel-position-title">
      <div className="hm-intel-kicker">03. / Competitive positioning</div>
      <h2 id="hm-intel-position-title">Similar capabilities.<br/>Similar eligibility.<br/>Different results.</h2>
      <div className="hm-intel-position-grid">
        <div className="hm-intel-position-lead">
          <p>Two businesses can possess similar technical capabilities and eligibility, yet experience very different federal results. The distinction is worth understanding before you commit resources to another pursuit.</p>
          <p>Perhaps you have already registered in SAM and earned an 8(a), WOSB, HUBZone or SDVOSB certification. Take stock of the investment you have already made in becoming eligible. Put those advantages to work through a strategy designed to identify and pursue suitable requirements. Eligibility alone does not establish a pipeline or make a proposal competitive.</p>
          <p>The difference may not lie in adding more employees, more equipment or another certification. It may lie in what your business does with the advantages it already has.</p>
        </div>
        <div className="hm-intel-position-steps">
          {[
            ['01.', 'The right things.', 'Qualify requirements against your capabilities, eligibility, capacity and commercial objectives.'],
            ['02.', 'At the right times.', 'Track acquisition forecasts, market research and recompetes to prepare before the solicitation arrives.'],
            ['03.', 'In the right contexts.', 'Understand the buyer, incumbent and competitive landscape; develop a responsive pursuit strategy.'],
            ['04.', 'In the right ways.', 'Translate your competitive advantages into a clear, compliant and differentiated proposal.'],
          ].map(([number,title,body])=><div key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div></div>)}
        </div>
      </div>
      <p className="hm-intel-position-close">Bring those elements together. Give the qualifications you have earned a strategy worthy of the business you have built.</p>
    </section>
    <section className="hm-intel-cta" style={image?{backgroundImage:`linear-gradient(90deg,rgba(0,0,0,.65),rgba(0,0,0,.88)),url("${image}")`}:undefined}><div><div className="hm-intel-kicker">04. / Your next opportunity</div><h2>Imagine your federal results finally reflecting the capabilities of the business you have built.</h2><p>Whether you have yet to win your first award or your existing federal portfolio falls short of your ambitions, discover how much of your competitive potential may already be within reach.</p><a href="#inquiries">Discover your competitive potential <span aria-hidden="true">↗</span></a></div></section>
  </>;
}

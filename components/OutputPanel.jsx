import React from 'react';

const OutputPanel = ({ blueprint }) => {
  if (!blueprint.understanding && !blueprint.brand) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-300 py-32 space-y-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-3xl bg-slate-50 flex items-center justify-center border-2 border-dashed border-slate-200">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.691.34a6 6 0 01-3.86.517l-2.387-.477a2 2 0 00-1.022.547l-1.162 1.162a2 2 0 00.586 3.414l9.74 1.391a2 2 0 001.428-.243l9.74-6.494a2 2 0 00.586-3.414l-1.162-1.162z" /></svg>
          </div>
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-indigo-500 rounded-full border-4 border-white animate-bounce" />
        </div>
        <div className="text-center">
          <p className="text-xl font-bold text-slate-900">System Ready</p>
          <p className="text-sm font-medium">Input your vision to initiate autonomous architecture.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-20">
      {blueprint.brand && (
        <section className="animate-fade-in">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-3">
             <span className="w-10 h-[1px] bg-slate-200"></span> Identity & Creative
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <div className="aspect-square rounded-3xl bg-slate-50 border border-slate-100 overflow-hidden shadow-inner group">
                {blueprint.brand.logoUrl ? (
                  <img src={blueprint.brand.logoUrl} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="Generated Logo" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center animate-pulse">
                    <div className="w-12 h-12 bg-slate-200 rounded-lg"></div>
                  </div>
                )}
              </div>
              <p className="text-[10px] text-center mt-3 font-bold text-slate-400 uppercase tracking-widest">Autonomous Identity v1.0</p>
            </div>
            <div className="md:col-span-2 space-y-6">
               <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                  <h4 className="font-black text-slate-900 text-lg mb-4">{blueprint.understanding?.project_title}</h4>
                  <p className="text-slate-600 italic leading-relaxed text-sm mb-6">"{blueprint.understanding?.goal}"</p>
                  <div className="flex gap-2">
                    {blueprint.brand.colorPalette.map((color, i) => (
                      <div key={i} className="group relative">
                        <div className="w-10 h-10 rounded-xl shadow-sm border border-white" style={{ backgroundColor: color }}></div>
                        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity uppercase">{color}</span>
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          </div>
        </section>
      )}

      {blueprint.reasoning && (
        <section className="animate-fade-in">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-3">
             <span className="w-10 h-[1px] bg-slate-200"></span> Reasoning Marathon
          </h3>
          <div className="bg-slate-900 rounded-3xl p-8 text-indigo-300 font-mono text-xs overflow-hidden relative border border-slate-800 shadow-2xl">
            <div className="absolute top-0 left-0 right-0 h-1 bg-indigo-500/20">
               <div className="h-full bg-indigo-500 animate-loading-bar"></div>
            </div>
            <div className="space-y-3">
              {blueprint.reasoning.thinking_steps.map((step, i) => (
                <div key={i} className="flex gap-4">
                  <span className="text-indigo-600 font-bold">[{i+1}]</span>
                  <span className="text-slate-300">{step}</span>
                </div>
              ))}
              <div className="flex gap-4 animate-pulse">
                <span className="text-indigo-600 font-bold">[{blueprint.reasoning.thinking_steps.length + 1}]</span>
                <span className="text-indigo-400 italic">Self-correction cycle complete. Optimal logic paths verified...</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {blueprint.design && (
        <section className="animate-fade-in">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-3">
             <span className="w-10 h-[1px] bg-slate-200"></span> Technical Architecture
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
              <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                Core Architecture
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed">{blueprint.design.architecture}</p>
            </div>
            <div className="space-y-4">
               {blueprint.design.recommended_stack.map((item, i) => (
                 <div key={i} className="p-5 bg-slate-50 border border-slate-100 rounded-2xl flex justify-between items-start group">
                   <div>
                     <p className="font-black text-slate-900">{item.name}</p>
                     <p className="text-xs text-slate-500 mt-1">{item.reason}</p>
                   </div>
                   <span className="px-2 py-1 bg-white border border-slate-200 rounded-md text-[10px] font-bold text-indigo-600 uppercase tracking-tighter">
                     {item.version_context}
                   </span>
                 </div>
               ))}
            </div>
          </div>

          {blueprint.design.grounding_metadata?.groundingChunks && (
            <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 flex items-center gap-2">
                <svg className="w-3 h-3 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                Google Search Grounding Sources
              </h5>
              <div className="flex flex-wrap gap-3">
                {blueprint.design.grounding_metadata.groundingChunks.map((chunk, i) =>
                  chunk.web && (
                    <a
                      key={i}
                      href={chunk.web.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-medium bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-indigo-600 hover:border-indigo-300 hover:bg-indigo-50/30 transition-all shadow-sm flex items-center gap-2"
                    >
                      <svg className="w-3 h-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      {chunk.web.title || 'Referenced Source'}
                    </a>
                  )
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {blueprint.verification && (
        <section className="animate-fade-in">
          <div className={`p-8 rounded-3xl border-2 ${
            blueprint.verification.final_verdict === 'Approved'
              ? 'bg-emerald-50 border-emerald-100'
              : 'bg-amber-50 border-amber-100'
          }`}>
            <div className="flex items-center justify-between mb-8">
               <div className="flex items-center gap-4">
                 <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg ${
                    blueprint.verification.final_verdict === 'Approved' ? 'bg-emerald-500' : 'bg-amber-500'
                 }`}>
                   <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04M12 21a8.966 8.966 0 01-5.982-2.275M15 15l1.5 1.5L20 12M12 21a8.966 8.966 0 005.982-2.275M12 21V14" /></svg>
                 </div>
                 <div>
                   <h3 className="text-xl font-black text-slate-900">Vibe Verification Check</h3>
                   <p className="text-sm font-medium opacity-60">Autonomous Audit Complete</p>
                 </div>
               </div>
               <div className="text-right">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Vibe Score</p>
                  <p className="text-3xl font-black text-slate-900">{blueprint.verification.vibe_check}</p>
               </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h5 className="font-bold text-slate-900 text-sm mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span> Audit Risks
                </h5>
                <ul className="space-y-2">
                  {blueprint.verification.risks.map((risk, i) => (
                    <li key={i} className="text-xs text-slate-600 flex gap-3">
                      <span className="text-red-400">•</span> {risk}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-end justify-end">
                <button className="px-8 py-3 bg-slate-900 text-white rounded-xl font-black text-sm tracking-widest uppercase hover:bg-slate-800 transition-colors">
                   Final Verdict: {blueprint.verification.final_verdict}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default OutputPanel;
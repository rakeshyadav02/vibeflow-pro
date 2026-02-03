import React, { useState, useCallback, useMemo, useEffect } from 'react';
import Layout from './components/Layout';
import InputForm from './components/InputForm';
import AgentStatusPanel from './components/AgentStatus';
import OutputPanel from './components/OutputPanel';
import { VibeFlowOrchestrator } from './services/geminiService';
import { AgentStatus } from './types';

const App = () => {
  const [state, setState] = useState({
    currentAgent: null,
    status: {},
    blueprint: {},
  });
  const [keySelected, setKeySelected] = useState(!!import.meta.env.VITE_GEMINI_API_KEY);

  useEffect(() => {
    // Check if API key is available
    if (import.meta.env.VITE_GEMINI_API_KEY) {
      setKeySelected(true);
    }
  }, []);

  const orchestrator = useMemo(() => new VibeFlowOrchestrator(), []);

  const handleSelectKey = async () => {
    // Since we're using env variable, just mark as selected
    if (import.meta.env.VITE_GEMINI_API_KEY) {
      setKeySelected(true);
    }
  };

  const handleBuild = useCallback(async (idea) => {
    setState({
      currentAgent: 'understanding',
      status: { understanding: AgentStatus.WORKING },
      blueprint: {},
    });

    try {
      const understanding = await orchestrator.runUnderstandingAgent(idea);
      setState((prev) => ({
        ...prev,
        currentAgent: 'brand',
        status: { ...prev.status, understanding: AgentStatus.COMPLETED, brand: AgentStatus.WORKING },
        blueprint: { ...prev.blueprint, understanding },
      }));

      const brand = await orchestrator.generateBrandAssets(understanding.project_title, understanding.goal);
      setState((prev) => ({
        ...prev,
        currentAgent: 'reasoning',
        status: { ...prev.status, brand: AgentStatus.COMPLETED, reasoning: AgentStatus.WORKING },
        blueprint: { ...prev.blueprint, brand },
      }));

      const reasoning = await orchestrator.runReasoningAgent(understanding);
      setState((prev) => ({
        ...prev,
        currentAgent: 'design',
        status: { ...prev.status, reasoning: AgentStatus.COMPLETED, design: AgentStatus.WORKING },
        blueprint: { ...prev.blueprint, reasoning },
      }));

      const design = await orchestrator.runDesignAgent(reasoning);
      setState((prev) => ({
        ...prev,
        currentAgent: 'verification',
        status: { ...prev.status, design: AgentStatus.COMPLETED, verification: AgentStatus.WORKING },
        blueprint: { ...prev.blueprint, design },
      }));

      const verification = await orchestrator.runVerificationAgent({
        understanding,
        brand,
        reasoning,
        design,
      });

      setState((prev) => ({
        ...prev,
        currentAgent: null,
        status: { ...prev.status, verification: AgentStatus.COMPLETED },
        blueprint: { ...prev.blueprint, verification },
      }));
    } catch (error) {
      console.error('Pipeline error:', error);
      if (error?.message?.includes("Requested entity was not found")) {
        setKeySelected(false);
      }
      setState((prev) => ({
        ...prev,
        error: error?.message || 'The Gemini reasoning pipeline encountered a conflict.',
        status: { ...prev.status, [prev.currentAgent || 'error']: AgentStatus.ERROR },
      }));
    }
  }, [orchestrator]);

  if (!keySelected) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-800 border border-slate-700 rounded-3xl p-10 text-center shadow-2xl">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-500/20">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">VibeFlow Pro</h1>
          <p className="text-slate-400 mb-8 text-sm leading-relaxed">
            To use Creative Autopilot and Marathon Reasoning features, you must select a Gemini 3 Pro enabled API key from a paid GCP project.
            <br/><br/>
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-indigo-400 hover:underline">Learn about Gemini API billing</a>
          </p>
          <button
            onClick={handleSelectKey}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all transform active:scale-[0.98]"
          >
            Connect API Key
          </button>
        </div>
      </div>
    );
  }

  return (
    <Layout onShowHistory={() => {}} historyCount={0}>
      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <InputForm onSubmit={handleBuild} isLoading={!!state.currentAgent} />
          <AgentStatusPanel state={state} />
        </div>

        <div className="lg:col-span-8">
          <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 min-h-[700px]">
            <header className="mb-10 flex items-center justify-between">
               <div>
                 <h2 className="text-3xl font-black text-slate-900 tracking-tight">Vibe Workspace</h2>
                 <p className="text-slate-500 font-medium">Autonomous Full-Stack Architect</p>
               </div>
               {state.blueprint.understanding?.project_title && (
                 <div className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-100 animate-pulse">
                   Project: {state.blueprint.understanding.project_title}
                 </div>
               )}
            </header>

            <OutputPanel blueprint={state.blueprint} />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default App;
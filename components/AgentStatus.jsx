import React from 'react';
import { AgentStatus } from '../types';

const AgentStatusPanel = ({ state }) => {
  const agents = [
    { id: 'understanding', label: 'Understanding Agent', icon: '🔍' },
    { id: 'reasoning', label: 'Reasoning Agent', icon: '🧠' },
    { id: 'design', label: 'Design Agent', icon: '🏗️' },
    { id: 'planning', label: 'Planning Agent', icon: '📅' },
    { id: 'verification', label: 'Verifier Agent', icon: '🛡️' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 h-full">
      <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
        <span className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </span>
        Pipeline Status
      </h3>

      <div className="space-y-6 relative">
        <div className="absolute left-[23px] top-2 bottom-2 w-0.5 bg-slate-100 -z-0" />

        {agents.map((agent) => {
          const status = state.status[agent.id] || AgentStatus.IDLE;
          const isWorking = status === AgentStatus.WORKING;
          const isCompleted = status === AgentStatus.COMPLETED;
          const isError = status === AgentStatus.ERROR;

          return (
            <div key={agent.id} className="flex items-center gap-4 relative z-10">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 transition-all duration-500 bg-white ${
                isCompleted ? 'border-green-500 text-green-500' :
                isWorking ? 'border-indigo-500 animate-pulse text-indigo-500' :
                isError ? 'border-red-500 text-red-500' : 'border-slate-100 text-slate-300'
              }`}>
                {isCompleted ? (
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                   </svg>
                ) : (
                  <span className="text-xl">{agent.icon}</span>
                )}
              </div>

              <div className="flex-1">
                <p className={`font-medium transition-colors ${
                  isCompleted ? 'text-green-700' :
                  isWorking ? 'text-indigo-700' :
                  isError ? 'text-red-700' : 'text-slate-400'
                }`}>
                  {agent.label}
                </p>
                <p className="text-xs text-slate-400">
                  {isCompleted ? 'Finished' :
                   isWorking ? 'Processing data...' :
                   isError ? 'Failed to process' : 'Waiting...'}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AgentStatusPanel;
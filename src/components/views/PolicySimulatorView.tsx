import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Cpu, 
  Sparkles, 
  Send, 
  ShieldAlert, 
  CheckCircle2, 
  ArrowRight, 
  Plus, 
  FileText, 
  Lock, 
  Sliders, 
  Wand2, 
  Activity, 
  Clock, 
  AlertTriangle 
} from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';
import { RoleBanner } from '../common/RoleBanner';
import { PRESET_SIMULATOR_SCENARIOS } from '../../data/mockData';
import { runPolicyRuleEngine, generateCustomHospitalScenario } from '../../engine/policyEngine';
import { SimulationResult, SimulatorParameters } from '../../types';

export const PolicySimulatorView: React.FC = () => {
  const { 
    policies, 
    addEvent, 
    createNewIncident, 
    setSelectedPolicyForExplorer, 
    setActiveTab,
    setSelectedIncidentForWorkspace
  } = useApp();

  const [inputScenario, setInputScenario] = useState('Patient admitted via ED with active internal bleeding requires emergency laparotomy. Pre-op antibiotic timing exceeded 60 mins, sterile drape breach occurred during rapid intubation, and emergency consent form was signed without second attending physician witness.');
  
  // Custom Scenario Parameters
  const [params, setParams] = useState<SimulatorParameters>({
    patientAcuity: 4,
    staffingRatio: '1:4',
    bedCapacity: 115,
    highAlertMed: true,
    shiftType: 'Night'
  });

  // Generator State
  const [genDept, setGenDept] = useState('Emergency Department');
  const [genRiskArea, setGenRiskArea] = useState('Medication Administration');
  const [genComplexity, setGenComplexity] = useState<'Standard' | 'Multi-Department Compound' | 'Sentinel Emergency'>('Multi-Department Compound');
  const [genNotes, setGenNotes] = useState('heparin, dialysis, night shift handover');
  const [generatedSteps, setGeneratedSteps] = useState<string[]>([]);

  const [result, setResult] = useState<SimulationResult | null>(() => {
    return runPolicyRuleEngine(inputScenario, policies, params);
  });

  const handleRunSimulation = () => {
    if (!inputScenario.trim()) return;
    const res = runPolicyRuleEngine(inputScenario, policies, params);
    setResult(res);
  };

  const handleParamChange = (key: keyof SimulatorParameters, val: any) => {
    const updated = { ...params, [key]: val };
    setParams(updated);
    if (inputScenario) {
      const res = runPolicyRuleEngine(inputScenario, policies, updated);
      setResult(res);
    }
  };

  const handleSelectPreset = (scenarioText: string) => {
    setInputScenario(scenarioText);
    const res = runPolicyRuleEngine(scenarioText, policies, params);
    setResult(res);
    setGeneratedSteps([]);
  };

  const handleGenerateCustom = () => {
    const generated = generateCustomHospitalScenario({
      department: genDept,
      incidentType: genRiskArea,
      complexity: genComplexity,
      keywords: genNotes
    });

    setInputScenario(generated.scenarioText);
    setGeneratedSteps(generated.stepByStepDetails);

    const res = runPolicyRuleEngine(generated.scenarioText, policies, params);
    setResult(res);
  };

  const handleCreateIncident = () => {
    if (!result) return;
    const inc = createNewIncident({
      eventType: `Simulation: ${result.policyName}`,
      severity: result.riskLevel,
      relatedPolicyId: result.policyId,
      relatedPolicyName: result.policyName,
      description: inputScenario,
      correctiveAction: result.recommendedWorkflow[0] || 'Enforce standard operating policy.'
    });
    setSelectedIncidentForWorkspace(inc);
    setActiveTab('incident-workspace');
  };

  const handleViewPolicy = () => {
    if (!result) return;
    const pol = policies.find(p => p.id === result.policyId);
    if (pol) {
      setSelectedPolicyForExplorer(pol);
      setActiveTab('policy-explorer');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Role Banner */}
      <RoleBanner />

      {/* Header */}
      <div className="p-5 rounded-2xl bg-[#151B2B] border border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <h1 className="text-2xl font-bold text-white">Policy Pulse™ Multi-Violation Simulator</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Test complex operational clinical scenarios against CarePolicy AI's deterministic rule engine with live parameter modeling.
          </p>
        </div>

        <span className="text-xs px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono font-bold">
          Rule Engine v2.4 Active
        </span>
      </div>

      {/* Preset Multi-Violation Scenarios Grid */}
      <div className="space-y-2">
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-slate-400 font-semibold block">
          Complex Multi-Violation Preset Scenarios (Click to test)
        </span>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PRESET_SIMULATOR_SCENARIOS.map(preset => (
            <button
              key={preset.id}
              onClick={() => handleSelectPreset(preset.scenarioText)}
              className="p-4 rounded-xl bg-[#151B2B] hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-400/50 text-left transition-all group space-y-1.5 shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-white group-hover:text-cyan-300">{preset.title}</span>
                  <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800 shrink-0 ml-1">
                    {preset.category.split(' + ')[0]}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-3">{preset.scenarioText}</p>
              </div>

              <div className="text-[10px] text-slate-500 font-mono pt-1 border-t border-slate-800/60 flex justify-between items-center">
                <span>{preset.department}</span>
                <span className="text-cyan-400 group-hover:translate-x-0.5 transition-transform inline-block">Test →</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Scenario Parameters Customization Panel */}
      <div className="p-5 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
          <Sliders className="w-4 h-4 text-cyan-400" /> Scenario Operational Parameters
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
          {/* Patient Acuity */}
          <div className="p-3 rounded-xl bg-[#070A14] border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase block">Patient Acuity Level</span>
            <select
              value={params.patientAcuity}
              onChange={e => handleParamChange('patientAcuity', Number(e.target.value))}
              className="w-full bg-transparent text-white font-bold focus:outline-none"
            >
              <option value={1} className="bg-[#151B2B]">Level 1 (Stable)</option>
              <option value={2} className="bg-[#151B2B]">Level 2 (Moderate)</option>
              <option value={3} className="bg-[#151B2B]">Level 3 (Urgent)</option>
              <option value={4} className="bg-[#151B2B]">Level 4 (Severe)</option>
              <option value={5} className="bg-[#151B2B]">Level 5 (Critical)</option>
            </select>
          </div>

          {/* Staffing Ratio */}
          <div className="p-3 rounded-xl bg-[#070A14] border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase block">Nurse Staffing Ratio</span>
            <select
              value={params.staffingRatio}
              onChange={e => handleParamChange('staffingRatio', e.target.value)}
              className="w-full bg-transparent text-white font-bold focus:outline-none"
            >
              <option value="1:1" className="bg-[#151B2B]">1:1 (Optimal)</option>
              <option value="1:2" className="bg-[#151B2B]">1:2 (Standard)</option>
              <option value="1:4" className="bg-[#151B2B]">1:4 (Tight)</option>
              <option value="1:6" className="bg-[#151B2B]">1:6 (Overburdened)</option>
            </select>
          </div>

          {/* Bed Capacity */}
          <div className="p-3 rounded-xl bg-[#070A14] border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase block">Bed Capacity Saturation</span>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={60}
                max={140}
                value={params.bedCapacity}
                onChange={e => handleParamChange('bedCapacity', Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
              <span className="font-mono text-cyan-400 font-bold shrink-0">{params.bedCapacity}%</span>
            </div>
          </div>

          {/* High Alert Med Toggle */}
          <div className="p-3 rounded-xl bg-[#070A14] border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase block">High-Alert Med / Procedure</span>
            <button
              onClick={() => handleParamChange('highAlertMed', !params.highAlertMed)}
              className={`w-full py-1.5 px-2 rounded-lg font-bold text-[11px] transition-colors ${
                params.highAlertMed ? 'bg-rose-950 text-rose-300 border border-rose-800' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {params.highAlertMed ? 'YES (High Alert)' : 'NO (Standard)'}
            </button>
          </div>

          {/* Shift Type */}
          <div className="p-3 rounded-xl bg-[#070A14] border border-slate-800 space-y-1 col-span-2 sm:col-span-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase block">Shift Environment</span>
            <select
              value={params.shiftType}
              onChange={e => handleParamChange('shiftType', e.target.value)}
              className="w-full bg-transparent text-white font-bold focus:outline-none"
            >
              <option value="Day" className="bg-[#151B2B]">Day Shift</option>
              <option value="Night" className="bg-[#151B2B]">Night Shift</option>
              <option value="Weekend Emergency" className="bg-[#151B2B]">Weekend Emergency</option>
            </select>
          </div>
        </div>
      </div>

      {/* Custom Input & Auto Generator Two-Column Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Custom Textarea Input */}
        <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-3 shadow-xl flex flex-col justify-between">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">
              Describe Operational Clinical Scenario:
            </label>
            <textarea
              rows={5}
              value={inputScenario}
              onChange={e => setInputScenario(e.target.value)}
              placeholder="e.g. 'Patient in ICU with suspected airborne tuberculosis transferred to Radiology without negative pressure bay clearance...'"
              className="w-full bg-[#070A14] border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleRunSimulation}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 hover:brightness-110 transition-all"
            >
              <Sparkles className="w-4 h-4 text-slate-950 fill-slate-950" />
              <span>Analyze Scenario with Policy Pulse™</span>
            </button>
          </div>
        </div>

        {/* Automatic Scenario Generator Tool */}
        <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-3 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
            <Wand2 className="w-4 h-4" /> Automatic Scenario Generator
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">Target Department:</label>
              <select
                value={genDept}
                onChange={e => setGenDept(e.target.value)}
                className="w-full bg-[#070A14] border border-slate-800 rounded-lg p-2 text-xs text-white"
              >
                <option value="Emergency Department">Emergency Department</option>
                <option value="ICU / Critical Care">ICU / Critical Care</option>
                <option value="Operating Theater">Operating Theater</option>
                <option value="Ward 4B">Ward 4B</option>
                <option value="Pediatrics & NICU">Pediatrics & NICU</option>
                <option value="Central Pharmacy">Central Pharmacy</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-1">Risk / Incident Area:</label>
              <select
                value={genRiskArea}
                onChange={e => setGenRiskArea(e.target.value)}
                className="w-full bg-[#070A14] border border-slate-800 rounded-lg p-2 text-xs text-white"
              >
                <option value="Medication Administration">Medication Administration</option>
                <option value="Infection Isolation">Infection Isolation</option>
                <option value="Surgical Timeout">Surgical Timeout</option>
                <option value="Blood Transfusion">Blood Transfusion</option>
                <option value="High Fall Risk">High Fall Risk</option>
                <option value="Controlled Substance">Controlled Substance</option>
              </select>
            </div>
          </div>

          <div className="text-xs">
            <label className="text-[10px] text-slate-400 block mb-1">Complexity Level:</label>
            <div className="flex gap-1.5 bg-[#070A14] p-1 rounded-xl border border-slate-800 text-[11px]">
              {(['Standard', 'Multi-Department Compound', 'Sentinel Emergency'] as const).map(lvl => (
                <button
                  key={lvl}
                  onClick={() => setGenComplexity(lvl)}
                  className={`flex-1 py-1.5 rounded-lg font-medium transition-colors ${
                    genComplexity === lvl ? 'bg-cyan-950 text-cyan-300 font-bold border border-cyan-800' : 'text-slate-400'
                  }`}
                >
                  {lvl.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="text-xs space-y-1">
            <label className="text-[10px] text-slate-400 block">Custom Clinical Notes / Keywords:</label>
            <input
              type="text"
              value={genNotes}
              onChange={e => setGenNotes(e.target.value)}
              placeholder="e.g. heparin, dialysis, weekend shift"
              className="w-full bg-[#070A14] border border-slate-800 rounded-lg p-2 text-xs text-white"
            />
          </div>

          <button
            onClick={handleGenerateCustom}
            className="w-full py-2 rounded-xl bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-800 text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
          >
            <Wand2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Auto-Generate Hospital Scenario</span>
          </button>
        </div>
      </div>

      {/* Generated Timeline Steps Callout if available */}
      {generatedSteps.length > 0 && (
        <div className="p-4 rounded-xl bg-[#151B2B] border border-slate-800 space-y-2 text-xs animate-fade-in shadow-md">
          <span className="font-bold text-cyan-400 font-mono text-[11px] block">Generated Scenario Clinical Sequence:</span>
          <div className="grid sm:grid-cols-2 gap-2">
            {generatedSteps.map((s, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-[#070A14] border border-slate-800 text-slate-300 font-mono text-[11px]">
                {s}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Simulation Output Card */}
      {result && (
        <div className="p-6 rounded-2xl bg-[#151B2B] border border-cyan-500/40 space-y-5 shadow-2xl animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-4">
              <RiskBadge level={result.riskLevel} size="lg" showPulse />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Policy Rule Matched</span>
                  <span className="text-[11px] font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                    Risk Score: {result.calculatedRiskScore}/100
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mt-0.5">{result.policyName} ({result.policyId})</h3>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleCreateIncident}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors flex items-center gap-1 shadow-md"
              >
                <Plus className="w-3.5 h-3.5" /> Create Incident
              </button>
              <button
                onClick={handleViewPolicy}
                className="px-3.5 py-2 rounded-xl bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-800 text-xs font-bold transition-colors flex items-center gap-1"
              >
                <FileText className="w-3.5 h-3.5 text-cyan-400" /> View Policy
              </button>
            </div>
          </div>

          {/* Condition & Impact */}
          <div className="grid md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-[#070A14] border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase">Detected Condition</span>
              <p className="text-slate-200 font-medium">{result.detectedCondition}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#070A14] border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase">Compliance Safety Impact</span>
              <p className="text-emerald-400 font-medium">{result.complianceImpact}</p>
            </div>
          </div>

          {/* Recommended Workflow List */}
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase text-cyan-400 font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Recommended Operational Workflow Steps:
            </span>
            <div className="space-y-2">
              {result.recommendedWorkflow.map((step, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#070A14] border border-slate-800 text-xs flex items-center gap-3">
                  <span className="h-6 w-6 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-800 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-slate-200 font-medium leading-relaxed">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Escalation Path & Audit Requirement */}
          <div className="grid md:grid-cols-2 gap-4 text-xs pt-2">
            <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-800/50 space-y-1">
              <span className="text-amber-400 font-bold block">Escalation Condition:</span>
              <p className="text-slate-300">{result.escalationPath}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-teal-950/20 border border-teal-800/50 space-y-1">
              <span className="text-teal-400 font-bold flex items-center gap-1">
                <Lock className="w-3.5 h-3.5" /> Audit Requirement:
              </span>
              <p className="text-slate-300">{result.auditRequirement}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

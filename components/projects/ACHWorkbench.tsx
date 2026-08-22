"use client";

import { useState } from "react";

type ConsistencyRating = "++" | "+" | "0" | "-" | "--";
type EvidenceWeight = "LOW" | "MEDIUM" | "HIGH";

interface Evidence {
  id: string;
  text: string;
  weight: EvidenceWeight;
  included: boolean;
}

interface Hypothesis {
  id: string;
  name: string;
}

const WEIGHT_VALUES: Record<EvidenceWeight, number> = {
  "LOW": 1,
  "MEDIUM": 2,
  "HIGH": 3,
};

const DEFAULT_SCENARIO = {
  caseNumber: "001",
  caseName: "SYSTEM ANOMALY",
  question: "What best explains the observed system failure?",
  hypotheses: [
    { id: "h1", name: "Equipment Failure" },
    { id: "h2", name: "Environmental Cause" },
    { id: "h3", name: "Human Error" },
    { id: "h4", name: "Combined Factors" },
  ] as Hypothesis[],
  evidence: [
    { id: "e1", text: "Intermittent sensor fault recorded before failure", weight: "MEDIUM" as EvidenceWeight, included: true },
    { id: "e2", text: "Environmental conditions exceeded nominal operating range", weight: "HIGH" as EvidenceWeight, included: true },
    { id: "e3", text: "Maintenance inspection found no visible hardware damage", weight: "MEDIUM" as EvidenceWeight, included: true },
    { id: "e4", text: "Operator procedure deviated from standard sequence", weight: "MEDIUM" as EvidenceWeight, included: true },
    { id: "e5", text: "Similar equipment showed degradation during prior testing", weight: "LOW" as EvidenceWeight, included: true },
    { id: "e6", text: "Failure occurred immediately after environmental transition", weight: "HIGH" as EvidenceWeight, included: true },
    { id: "e7", text: "No error logs found in system memory", weight: "MEDIUM" as EvidenceWeight, included: true },
  ] as Evidence[],
};

const DEFAULT_MATRIX: Record<string, ConsistencyRating> = {
  "e1-h1": "++",
  "e1-h2": "0",
  "e1-h3": "-",
  "e1-h4": "+",
  "e2-h1": "-",
  "e2-h2": "++",
  "e2-h3": "-",
  "e2-h4": "+",
  "e3-h1": "-",
  "e3-h2": "0",
  "e3-h3": "+",
  "e3-h4": "0",
  "e4-h1": "-",
  "e4-h2": "-",
  "e4-h3": "++",
  "e4-h4": "+",
  "e5-h1": "+",
  "e5-h2": "-",
  "e5-h3": "-",
  "e5-h4": "0",
  "e6-h1": "-",
  "e6-h2": "+",
  "e6-h3": "-",
  "e6-h4": "++",
  "e7-h1": "0",
  "e7-h2": "0",
  "e7-h3": "+",
  "e7-h4": "-",
};

export default function ACHWorkbench() {
  const [hypotheses, setHypotheses] = useState<Hypothesis[]>(DEFAULT_SCENARIO.hypotheses);
  const [evidence, setEvidence] = useState<Evidence[]>(DEFAULT_SCENARIO.evidence);
  const [matrix, setMatrix] = useState<Record<string, ConsistencyRating>>(DEFAULT_MATRIX);
  const [assumptions, setAssumptions] = useState<{ id: string; text: string; challenged: boolean }[]>([
    { id: "a1", text: "Failure mechanism is singular and identifiable", challenged: false },
    { id: "a2", text: "All relevant evidence has been collected", challenged: false },
    { id: "a3", text: "Operator testimony is reliable and complete", challenged: false },
  ]);
  const [infoGaps, setInfoGaps] = useState<{ id: string; text: string }[]>([
    { id: "g1", text: "Confirmation of component internal state before failure" },
    { id: "g2", text: "Independent environmental measurement verification" },
    { id: "g3", text: "Operator timeline clarification and corroboration" },
  ]);
  const [confidence, setConfidence] = useState<"LOW" | "MODERATE" | "HIGH">("MODERATE");
  const [showExplainer, setShowExplainer] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [newAssumption, setNewAssumption] = useState("");

  const calculateInconsistency = (hypothesisId: string): { score: number; impact: string[] } => {
    let score = 0;
    const impactEvidence: string[] = [];

    evidence.forEach((e) => {
      if (!e.included) return;
      const key = `${e.id}-${hypothesisId}`;
      const rating = matrix[key] || "0";
      const weight = WEIGHT_VALUES[e.weight];

      if (rating === "-" || rating === "--") {
        const penalty = rating === "-" ? weight : weight * 2;
        score += penalty;
        impactEvidence.push(e.id);
      }
    });

    return { score, impact: impactEvidence };
  };

  const hypothesisScores = hypotheses.map(h => ({
    ...h,
    ...calculateInconsistency(h.id),
  })).sort((a, b) => a.score - b.score);

  const toggleEvidenceIncluded = (evidenceId: string) => {
    setEvidence(prev =>
      prev.map(e => e.id === evidenceId ? { ...e, included: !e.included } : e)
    );
  };

  const toggleAssumptionChallenged = (assumptionId: string) => {
    setAssumptions(prev =>
      prev.map(a => a.id === assumptionId ? { ...a, challenged: !a.challenged } : a)
    );
  };

  const addAssumption = () => {
    if (newAssumption.trim()) {
      setAssumptions(prev => [...prev, {
        id: `a${Date.now()}`,
        text: newAssumption,
        challenged: false,
      }]);
      setNewAssumption("");
    }
  };

  const removeAssumption = (id: string) => {
    setAssumptions(prev => prev.filter(a => a.id !== id));
  };

  const addInfoGap = () => {
    // For simplicity, just add a placeholder
    setInfoGaps(prev => [...prev, {
      id: `g${Date.now()}`,
      text: "Information gap",
    }]);
  };

  const removeInfoGap = (id: string) => {
    setInfoGaps(prev => prev.filter(g => g.id !== id));
  };

  const cycleRating = (evidenceId: string, hypothesisId: string) => {
    const key = `${evidenceId}-${hypothesisId}`;
    const current = matrix[key] || "0";
    const ratings: ConsistencyRating[] = ["++", "+", "0", "-", "--"];
    const nextIndex = (ratings.indexOf(current) + 1) % ratings.length;
    setMatrix(prev => ({
      ...prev,
      [key]: ratings[nextIndex],
    }));
  };

  const resetCase = () => {
    setHypotheses(DEFAULT_SCENARIO.hypotheses);
    setEvidence(DEFAULT_SCENARIO.evidence);
    setMatrix(DEFAULT_MATRIX);
    setAssumptions([
      { id: "a1", text: "Failure mechanism is singular and identifiable", challenged: false },
      { id: "a2", text: "All relevant evidence has been collected", challenged: false },
      { id: "a3", text: "Operator testimony is reliable and complete", challenged: false },
    ]);
    setInfoGaps([
      { id: "g1", text: "Confirmation of component internal state before failure" },
      { id: "g2", text: "Independent environmental measurement verification" },
      { id: "g3", text: "Operator timeline clarification and corroboration" },
    ]);
    setConfidence("MODERATE");
  };

  const getRatingColor = (rating: ConsistencyRating | undefined): string => {
    switch (rating) {
      case "++": return "bg-white/15 border-white/30";
      case "+": return "bg-white/10 border-white/20";
      case "0": return "bg-white/5 border-white/10";
      case "-": return "bg-red-900/20 border-red-700/30";
      case "--": return "bg-red-950/30 border-red-800/40";
      default: return "bg-white/5 border-white/10";
    }
  };

  const getRatingSymbol = (rating: ConsistencyRating | undefined): string => {
    return rating || "0";
  };

  return (
    <div className="space-y-6 text-white">
      {/* Header */}
      <div>
        <div className="font-mono text-[10px] tracking-[0.16em] text-white/35 mb-2">ANALYTIC WORKSPACE // CASE {DEFAULT_SCENARIO.caseNumber}</div>
        <div className="font-mono text-[9px] tracking-[0.12em] text-red-600/60 mb-4">FICTIONAL TRAINING SCENARIO</div>
        <h1 className="text-3xl font-bold tracking-[-0.025em] mb-2">{DEFAULT_SCENARIO.caseName}</h1>
        <p className="text-base text-white/55">{DEFAULT_SCENARIO.question}</p>
      </div>

      {/* How to Play */}
      <div className="rounded-[20px] border border-white/10 bg-white/[0.02] p-5 backdrop-blur-xl">
        <button
          type="button"
          onClick={() => setShowHowToPlay(!showHowToPlay)}
          aria-expanded={showHowToPlay}
          className="flex w-full items-center justify-between gap-4 text-left"
        >
          <span className="font-mono text-[12px] tracking-[0.12em] text-white/70">HOW TO PLAY</span>
          <span className={`text-white/50 transition-transform ${showHowToPlay ? "rotate-180" : ""}`} aria-hidden="true">▼</span>
        </button>
        {showHowToPlay && (
          <div className="mt-4 grid gap-3 text-[11px] leading-relaxed text-white/60 sm:grid-cols-2 lg:grid-cols-3">
            <p><strong className="text-white/75">1. Rate the matrix.</strong> Click each cell to compare evidence with a hypothesis.</p>
            <p><strong className="text-white/75">2. Find contradictions.</strong> Lower scores mean fewer inconsistencies.</p>
            <p><strong className="text-white/75">3. Challenge the case.</strong> Review assumptions, gaps, and your confidence.</p>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: Hypotheses */}
        <div className="lg:col-span-1">
          <div className="rounded-[20px] border border-white/10 bg-white/[0.02] p-6 backdrop-blur-xl">
            <h2 className="font-mono text-[11px] tracking-[0.16em] text-white/40 mb-4 uppercase">HYPOTHESES</h2>
            <div className="space-y-2">
              {hypotheses.map((h) => (
                <div key={h.id} className="rounded-lg bg-white/5 border border-white/10 p-3">
                  <div className="font-mono text-[12px] text-white/70">{h.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center: Matrix */}
        <div className="lg:col-span-2">
          <div className="rounded-[20px] border border-white/10 bg-white/[0.02] p-6 backdrop-blur-xl overflow-x-auto">
            <h2 className="font-mono text-[11px] tracking-[0.16em] text-white/40 mb-4 uppercase">CONSISTENCY MATRIX</h2>
            <div className="inline-block">
              <table className="border-collapse">
                <thead>
                  <tr>
                    <th className="border border-white/10 bg-white/5 p-3 text-left font-mono text-[10px] text-white/40 w-[200px]">EVIDENCE</th>
                    {hypotheses.map((h) => (
                      <th key={h.id} className="border border-white/10 bg-white/5 p-2 font-mono text-[9px] text-white/40 w-[80px] text-center">{h.name.split(" ")[0]}</th>
                    ))}
                    <th className="border border-white/10 bg-white/5 p-2 font-mono text-[9px] text-white/40 w-[70px] text-center">WEIGHT</th>
                  </tr>
                </thead>
                <tbody>
                  {evidence.map((e) => (
                    <tr key={e.id} className={e.included ? "" : "opacity-40"}>
                      <td className="border border-white/10 p-3">
                        <button
                          onClick={() => toggleEvidenceIncluded(e.id)}
                          className={`text-left font-mono text-[10px] text-white/60 hover:text-white transition-colors ${e.included ? "" : "line-through"}`}
                          title={e.included ? "Click to exclude" : "Click to include"}
                        >
                          {e.text}
                        </button>
                      </td>
                      {hypotheses.map((h) => (
                        <td key={`${e.id}-${h.id}`} className="border border-white/10 p-2">
                          <button
                            onClick={() => cycleRating(e.id, h.id)}
                            disabled={!e.included}
                            className={`w-full h-10 rounded font-mono text-[11px] font-bold border transition-colors ${getRatingColor(matrix[`${e.id}-${h.id}`])} disabled:opacity-30 disabled:cursor-not-allowed hover:enabled:brightness-110`}
                          >
                            {getRatingSymbol(matrix[`${e.id}-${h.id}`])}
                          </button>
                        </td>
                      ))}
                      <td className="border border-white/10 p-2 text-center">
                        <span className="font-mono text-[9px] text-white/50">{e.weight}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 font-mono text-[9px] text-white/40">
              <div>++ = Strongly Consistent | + = Consistent | 0 = Neutral | - = Inconsistent | -- = Strongly Inconsistent</div>
            </div>
          </div>
        </div>
      </div>

      {/* Ranking */}
      <div className="rounded-[20px] border border-white/10 bg-white/[0.02] p-6 backdrop-blur-xl">
        <h2 className="font-mono text-[11px] tracking-[0.16em] text-white/40 mb-4 uppercase">INCONSISTENCY ASSESSMENT</h2>
        <div className="space-y-3">
          {hypothesisScores.map((h, index) => (
            <div key={h.id} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[12px] text-white/70">{h.name}</span>
                <span className="font-mono text-[11px] text-white/50">Score: {h.score}</span>
              </div>
              {index === 0 && (
                <div className="font-mono text-[9px] text-green-600/70">★ LEAST INCONSISTENT HYPOTHESIS</div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-4 text-[12px] text-white/40">
          <p>ACH emphasizes evidence that is <em>inconsistent</em> with a hypothesis rather than simply counting supporting evidence. The least inconsistent hypothesis has fewer contradictions based on current evidence.</p>
        </div>
      </div>

      {/* Assumptions & Gaps */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Assumptions */}
        <div className="rounded-[20px] border border-white/10 bg-white/[0.02] p-6 backdrop-blur-xl">
          <h2 className="font-mono text-[11px] tracking-[0.16em] text-white/40 mb-4 uppercase">ASSUMPTIONS //</h2>
          <div className="space-y-2 mb-4">
            {assumptions.map((a) => (
              <div key={a.id} className={`rounded-lg border p-3 ${a.challenged ? "bg-yellow-900/15 border-yellow-700/30" : "bg-white/5 border-white/10"}`}>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className={`text-[11px] ${a.challenged ? "text-yellow-600/70" : "text-white/60"}`}>{a.text}</span>
                  <button
                    onClick={() => toggleAssumptionChallenged(a.id)}
                    className="text-[9px] text-white/30 hover:text-white/60 transition"
                  >
                    {a.challenged ? "✓" : "○"}
                  </button>
                </div>
                {a.id.startsWith("a") && parseInt(a.id.substring(1)) > 3 && (
                  <button
                    onClick={() => removeAssumption(a.id)}
                    className="text-[9px] text-white/25 hover:text-red-600/70 transition"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newAssumption}
              onChange={(e) => setNewAssumption(e.target.value)}
              placeholder="Add assumption..."
              className="flex-1 bg-white/5 border border-white/10 rounded px-3 py-2 font-mono text-[11px] text-white placeholder-white/25 outline-none focus:border-white/30"
              onKeyDown={(e) => e.key === "Enter" && addAssumption()}
            />
            <button
              onClick={addAssumption}
              className="px-3 py-2 bg-white/10 border border-white/20 rounded font-mono text-[10px] hover:bg-white/15 transition"
            >
              ADD
            </button>
          </div>
        </div>

        {/* Information Gaps */}
        <div className="rounded-[20px] border border-white/10 bg-white/[0.02] p-6 backdrop-blur-xl">
          <h2 className="font-mono text-[11px] tracking-[0.16em] text-white/40 mb-4 uppercase">INFORMATION GAPS //</h2>
          <div className="space-y-2 mb-4">
            {infoGaps.map((g) => (
              <div key={g.id} className="rounded-lg bg-white/5 border border-white/10 p-3 flex items-start justify-between gap-2">
                <span className="text-[11px] text-white/60">{g.text}</span>
                {g.id.startsWith("g") && parseInt(g.id.substring(1)) > 3 && (
                  <button
                    onClick={() => removeInfoGap(g.id)}
                    className="text-[9px] text-white/25 hover:text-red-600/70 transition"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            onClick={addInfoGap}
            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded font-mono text-[10px] hover:bg-white/15 transition"
          >
            + ADD GAP
          </button>
        </div>
      </div>

      {/* Confidence & Controls */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Confidence */}
        <div className="rounded-[20px] border border-white/10 bg-white/[0.02] p-6 backdrop-blur-xl">
          <h2 className="font-mono text-[11px] tracking-[0.16em] text-white/40 mb-4 uppercase">ASSESSMENT CONFIDENCE</h2>
          <div className="flex gap-3 mb-4">
            {(["LOW", "MODERATE", "HIGH"] as const).map((level) => (
              <button
                key={level}
                onClick={() => setConfidence(level)}
                className={`flex-1 px-4 py-3 rounded-lg font-mono text-[11px] border transition ${
                  confidence === level
                    ? "bg-white/15 border-white/30 text-white"
                    : "bg-white/5 border-white/10 text-white/50 hover:bg-white/10"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-white/40">Confidence should reflect evidence quality, corroboration, gaps, assumptions, and alternative explanations.</p>
        </div>

        {/* Controls */}
        <div className="rounded-[20px] border border-white/10 bg-white/[0.02] p-6 backdrop-blur-xl flex flex-col justify-between">
          <div>
            <h2 className="font-mono text-[11px] tracking-[0.16em] text-white/40 mb-4 uppercase">CONTROLS</h2>
            <button
              onClick={() => setShowExplainer(!showExplainer)}
              className="w-full px-4 py-3 rounded-lg font-mono text-[11px] bg-white/10 border border-white/20 text-white hover:bg-white/15 transition mb-3"
            >
              {showExplainer ? "HIDE" : "SHOW"} HOW ACH WORKS
            </button>
          </div>
          <button
            onClick={resetCase}
            className="px-4 py-3 rounded-lg font-mono text-[11px] bg-white/10 border border-white/20 text-white/70 hover:bg-white/15 hover:text-white transition"
          >
            ↻ RESET CASE
          </button>
        </div>
      </div>

      {/* Explainer */}
      {showExplainer && (
        <div className="rounded-[20px] border border-white/10 bg-white/[0.02] p-6 backdrop-blur-xl">
          <h2 className="font-mono text-[11px] tracking-[0.16em] text-white/40 mb-4 uppercase">HOW ACH WORKS</h2>
          <div className="space-y-3 text-[12px] text-white/60 leading-relaxed">
            <p><strong>1. Define hypotheses:</strong> Competing explanations for the observed evidence or situation.</p>
            <p><strong>2. List evidence:</strong> All relevant facts, observations, and intelligence items.</p>
            <p><strong>3. Evaluate consistency:</strong> For each piece of evidence, assess how consistent it is with each hypothesis.</p>
            <p><strong>4. Focus on inconsistency:</strong> ACH emphasizes disconfirming evidence—evidence that contradicts a hypothesis is more valuable than supporting evidence.</p>
            <p><strong>5. Challenge assumptions:</strong> Identify and document assumptions underlying your analysis. Challenge them to test robustness.</p>
            <p><strong>6. Identify information gaps:</strong> Recognize what information you lack and would need to increase confidence.</p>
            <p><strong>7. Reassess confidence:</strong> Your final assessment confidence should reflect the quality of evidence, the robustness of your assumptions, and remaining gaps.</p>
          </div>
        </div>
      )}
    </div>
  );
}

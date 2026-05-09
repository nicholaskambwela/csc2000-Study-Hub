"use client";

import React from "react";

interface DiagramProps {
  color: string;
}

// Integer Division Trap Diagram
export function IntegerDivisionDiagram({ color }: DiagramProps) {
  return (
    <svg viewBox="0 0 400 200" className="w-full max-w-md mx-auto my-4" style={{ minHeight: 160 }}>
      <rect x="20" y="20" width="170" height="70" rx={8} fill={`${color}10`} stroke={color} strokeWidth={1.5} />
      <text x="105" y="42" textAnchor="middle" fill="#e2e8f0" fontSize={11} fontWeight="bold" fontFamily="monospace">7 / 2</text>
      <text x="105" y="58" textAnchor="middle" fill="#94a3b8" fontSize={9}>both operands: int</text>
      <text x="105" y="78" textAnchor="middle" fill="#ef4444" fontSize={12} fontWeight="bold">= 3 (truncated!)</text>

      <rect x="210" y="20" width="170" height="70" rx={8} fill="#10b98110" stroke="#10b981" strokeWidth={1.5} />
      <text x="295" y="42" textAnchor="middle" fill="#e2e8f0" fontSize={11} fontWeight="bold" fontFamily="monospace">7.0 / 2</text>
      <text x="295" y="58" textAnchor="middle" fill="#94a3b8" fontSize={9}>one operand: double</text>
      <text x="295" y="78" textAnchor="middle" fill="#10b981" fontSize={12} fontWeight="bold">= 3.5 (promoted)</text>

      <rect x="20" y="110" width="360" height="45" rx={8} fill="#ef444410" stroke="#ef4444" strokeWidth={1.5} strokeDasharray="5,3" />
      <text x="200" y="128" textAnchor="middle" fill="#ef4444" fontSize={10} fontWeight="bold">Variable type does NOT affect division!</text>
      <text x="200" y="145" textAnchor="middle" fill="#94a3b8" fontSize={9} fontFamily="monospace">double z = 7 / 2; = z = 3.0 (not 3.5!)</text>

      <text x="200" y="180" textAnchor="middle" fill="#fbbf24" fontSize={9} fontWeight="bold">Division depends on OPERAND types, not variable type</text>
    </svg>
  );
}

// Switch Fall-Through Diagram
export function SwitchFallthroughDiagram({ color }: DiagramProps) {
  return (
    <svg viewBox="0 0 440 280" className="w-full max-w-md mx-auto my-4" style={{ minHeight: 220 }}>
      <text x="110" y="20" textAnchor="middle" fill="#10b981" fontSize={12} fontWeight="bold">WITH break</text>
      {["case 1", "case 2 (match)", "case 3", "default"].map((label, i) => (
        <g key={`wb-${i}`}>
          <rect x="20" y={35 + i * 35} width={140} height={28} rx={4} fill={i === 1 ? `${color}25` : `${color}08`} stroke={i === 1 ? color : `${color}40`} strokeWidth={1} />
          <text x="90" y={53 + i * 35} textAnchor="middle" fill={i === 1 ? "#e2e8f0" : "#64748b"} fontSize={10} fontFamily="monospace">{label}</text>
          {i === 1 && (
            <>
              <text x="170" y={53 + i * 35} fill="#10b981" fontSize={9}>- output</text>
              <text x="170" y={53 + i * 35 - 10} fill="#ef4444" fontSize={8} fontWeight="bold">break</text>
              <line x1="160" y1={38 + i * 35} x2="160" y2={35 + i * 35 + 28} stroke="#ef4444" strokeWidth={3} />
            </>
          )}
        </g>
      ))}
      <text x="90" y={35 + 4 * 35 + 15} textAnchor="middle" fill="#10b981" fontSize={9}>Only matching case runs</text>

      <text x="330" y="20" textAnchor="middle" fill="#ef4444" fontSize={12} fontWeight="bold">WITHOUT break</text>
      {["case 1", "case 2 (match)", "case 3 (falls)", "default (falls)"].map((label, i) => (
        <g key={`nb-${i}`}>
          <rect x="240" y={35 + i * 35} width={140} height={28} rx={4} fill={i >= 1 ? `${color}25` : `${color}08`} stroke={i >= 1 ? color : `${color}40`} strokeWidth={1} />
          <text x="310" y={53 + i * 35} textAnchor="middle" fill={i >= 1 ? "#e2e8f0" : "#64748b"} fontSize={10} fontFamily="monospace">{label}</text>
          {i >= 1 && i < 3 && (
            <line x1="310" y1={63 + i * 35} x2="310" y2={70 + i * 35} stroke="#ef4444" strokeWidth={1.5} strokeDasharray="3,2" />
          )}
        </g>
      ))}
      <text x="310" y={35 + 4 * 35 + 15} textAnchor="middle" fill="#ef4444" fontSize={9}>Fall-through: all cases after match run!</text>
    </svg>
  );
}

// Loop Flow Sub-component (declared outside render)
function LoopFlow({ x, title, steps, highlightIdx, color }: { x: number; title: string; steps: { label: string; sub: string }[]; highlightIdx: number; color: string }) {
  return (
    <g>
      <text x={x + 65} y="22" textAnchor="middle" fill={color} fontSize={12} fontWeight="bold">{title}</text>
      {steps.map((step, i) => {
        const y = 40 + i * 38;
        const isHighlight = i === highlightIdx;
        return (
          <g key={i}>
            <rect x={x} y={y} width={130} height={30} rx={4} fill={isHighlight ? `${color}25` : `${color}08`} stroke={isHighlight ? color : `${color}40`} strokeWidth={1} />
            <text x={x + 10} y={y + 13} fill="#e2e8f0" fontSize={9} fontWeight="bold">{step.label}</text>
            <text x={x + 10} y={y + 24} fill="#94a3b8" fontSize={8}>{step.sub}</text>
            {i < steps.length - 1 && (
              <line x1={x + 65} y1={y + 30} x2={x + 65} y2={y + 38} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3,2" />
            )}
          </g>
        );
      })}
    </g>
  );
}

// Loop Comparison Diagram
export function LoopComparisonDiagram({ color }: DiagramProps) {

  return (
    <svg viewBox="0 0 500 240" className="w-full max-w-xl mx-auto my-4" style={{ minHeight: 200 }}>
      <LoopFlow x={5} title="for / while" color={color} steps={[
        { label: "1. Check condition", sub: "May run 0 times!" },
        { label: "2. Execute body", sub: "If condition is true" },
        { label: "3. Update and repeat", sub: "Back to step 1" },
      ]} highlightIdx={0} />

      <LoopFlow x={175} title="do-while" color={color} steps={[
        { label: "1. Execute body", sub: "Always runs first!" },
        { label: "2. Check condition", sub: "Then decides" },
        { label: "3. Repeat if true", sub: "Back to step 1" },
      ]} highlightIdx={0} />

      <rect x="340" y="40" width="155" height="100" rx={8} fill={`${color}10`} stroke={color} strokeWidth={1} />
      <text x="417" y="62" textAnchor="middle" fill="#fbbf24" fontSize={10} fontWeight="bold">Key Difference</text>
      <text x="350" y="80" fill="#e2e8f0" fontSize={9}>for/while: check FIRST</text>
      <text x="350" y="95" fill="#94a3b8" fontSize={8}>{">"} min 0 executions</text>
      <text x="350" y="115" fill="#e2e8f0" fontSize={9}>do-while: execute FIRST</text>
      <text x="350" y="130" fill="#94a3b8" fontSize={8}>{">"} min 1 execution</text>
    </svg>
  );
}

// Array Memory Layout Diagram
export function ArrayMemoryDiagram({ color }: DiagramProps) {
  const elements = ["85", "92", "77", "95", "88"];
  const cellW = 60;
  const startX = 80;

  return (
    <svg viewBox="0 0 480 200" className="w-full max-w-lg mx-auto my-4" style={{ minHeight: 160 }}>
      <text x="240" y="22" textAnchor="middle" fill="#e2e8f0" fontSize={12} fontFamily="monospace">
        int[] scores = {"{85, 92, 77, 95, 88}"}
      </text>
      {elements.map((val, i) => {
        const x = startX + i * cellW;
        return (
          <g key={i}>
            <rect x={x} y="40" width={cellW} height="50" rx={4} fill={`${color}10`} stroke={color} strokeWidth={1.5} />
            <text x={x + cellW / 2} y="70" textAnchor="middle" fill="#e2e8f0" fontSize={14} fontWeight="bold" fontFamily="monospace">{val}</text>
            <text x={x + cellW / 2} y="108" textAnchor="middle" fill={color} fontSize={10} fontWeight="bold">[{i}]</text>
            {i === 0 && <text x={x + cellW / 2} y="122" textAnchor="middle" fill="#94a3b8" fontSize={8}>first</text>}
            {i === elements.length - 1 && <text x={x + cellW / 2} y="122" textAnchor="middle" fill="#94a3b8" fontSize={8}>last</text>}
          </g>
        );
      })}
      <text x="240" y="150" textAnchor="middle" fill="#e2e8f0" fontSize={11} fontFamily="monospace">
        scores.length = <tspan fill={color} fontWeight="bold">5</tspan>
      </text>
      <text x="240" y="172" textAnchor="middle" fill="#fbbf24" fontSize={9}>Zero-indexed: first=[0], last=[length-1]=[4]</text>
      <text x="240" y="190" textAnchor="middle" fill="#ef4444" fontSize={9}>scores[5] = ArrayIndexOutOfBoundsException!</text>
    </svg>
  );
}

// Class vs Object Diagram
export function ClassVsObjectDiagram({ color }: DiagramProps) {
  return (
    <svg viewBox="0 0 480 230" className="w-full max-w-lg mx-auto my-4" style={{ minHeight: 200 }}>
      <rect x="20" y="15" width="180" height="180" rx={8} fill={`${color}10`} stroke={color} strokeWidth={2} strokeDasharray="6,3" />
      <rect x="20" y="15" width="180" height="30" rx={8} fill={`${color}25`} stroke={color} strokeWidth={2} />
      <text x="110" y="35" textAnchor="middle" fill={color} fontSize={12} fontWeight="bold">Class (Blueprint)</text>
      <text x="35" y="62" fill="#e2e8f0" fontSize={10} fontFamily="monospace">Animal</text>
      <line x1="30" y1="70" x2="190" y2="70" stroke={`${color}40`} strokeWidth={1} />
      <text x="35" y="87" fill="#94a3b8" fontSize={9} fontFamily="monospace">- height: double</text>
      <text x="35" y="102" fill="#94a3b8" fontSize={9} fontFamily="monospace">+ name: String</text>
      <line x1="30" y1="112" x2="190" y2="112" stroke={`${color}40`} strokeWidth={1} />
      <text x="35" y="129" fill="#94a3b8" fontSize={9} fontFamily="monospace">+ speak(): void</text>

      <defs>
        <marker id={`cvo-${color.replace("#","")}`} markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={color} />
        </marker>
      </defs>
      <line x1="205" y1="110" x2="260" y2="60" stroke={color} strokeWidth={2} markerEnd={`url(#cvo-${color.replace("#","")})`} />
      <line x1="205" y1="110" x2="260" y2="155" stroke={color} strokeWidth={2} markerEnd={`url(#cvo-${color.replace("#","")})`} />
      <text x="230" y="80" fill="#94a3b8" fontSize={8}>new</text>
      <text x="230" y="142" fill="#94a3b8" fontSize={8}>new</text>

      <rect x="270" y="20" width="190" height="90" rx={8} fill="#10b98115" stroke="#10b981" strokeWidth={1.5} />
      <rect x="270" y="20" width="190" height="25" rx={8} fill="#10b98125" stroke="#10b981" strokeWidth={1.5} />
      <text x="365" y="38" textAnchor="middle" fill="#10b981" fontSize={11} fontWeight="bold">Object 1</text>
      <text x="285" y="60" fill="#e2e8f0" fontSize={9} fontFamily="monospace">name = "Snake"</text>
      <text x="285" y="75" fill="#e2e8f0" fontSize={9} fontFamily="monospace">height = 0.5</text>
      <text x="285" y="98" fill="#94a3b8" fontSize={8}>a1.speak() - "I am Snake"</text>

      <rect x="270" y="120" width="190" height="90" rx={8} fill="#8b5cf615" stroke="#8b5cf6" strokeWidth={1.5} />
      <rect x="270" y="120" width="190" height="25" rx={8} fill="#8b5cf625" stroke="#8b5cf6" strokeWidth={1.5} />
      <text x="365" y="138" textAnchor="middle" fill="#8b5cf6" fontSize={11} fontWeight="bold">Object 2</text>
      <text x="285" y="160" fill="#e2e8f0" fontSize={9} fontFamily="monospace">name = "Monkey"</text>
      <text x="285" y="175" fill="#e2e8f0" fontSize={9} fontFamily="monospace">height = 1.2</text>
      <text x="285" y="198" fill="#94a3b8" fontSize={8}>a2.speak() - "I am Monkey"</text>

      <text x="110" y="212" textAnchor="middle" fill="#94a3b8" fontSize={9}>Defines structure</text>
      <text x="365" y="225" textAnchor="middle" fill="#94a3b8" fontSize={9}>Specific instances with data</text>
    </svg>
  );
}

// Access Modifiers Matrix
export function AccessModifiersDiagram({ color }: DiagramProps) {
  const modifiers = [
    { name: "public", self: true, pkg: true, sub: true, world: true, c: "#10b981" },
    { name: "protected", self: true, pkg: true, sub: true, world: false, c: "#f59e0b" },
    { name: "default", self: true, pkg: true, sub: false, world: false, c: "#8b5cf6" },
    { name: "private", self: true, pkg: false, sub: false, world: false, c: "#ef4444" },
  ];

  return (
    <svg viewBox="0 0 440 200" className="w-full max-w-lg mx-auto my-4" style={{ minHeight: 180 }}>
      <text x="80" y="25" textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight="bold">Modifier</text>
      <text x="175" y="25" textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight="bold">Same Class</text>
      <text x="255" y="25" textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight="bold">Same Pkg</text>
      <text x="335" y="25" textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight="bold">Subclass</text>
      <text x="405" y="25" textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight="bold">World</text>
      <line x1="15" y1="32" x2="435" y2="32" stroke="#334155" strokeWidth={1} />

      {modifiers.map((mod, i) => {
        const y = 50 + i * 38;
        return (
          <g key={mod.name}>
            <rect x="20" y={y - 12} width="410" height={32} rx={4} fill={`${mod.c}08`} />
            <text x="80" y={y + 7} textAnchor="middle" fill={mod.c} fontSize={12} fontWeight="bold" fontFamily="monospace">{mod.name}</text>
            <text x="175" y={y + 7} textAnchor="middle" fill={mod.self ? "#10b981" : "#475569"} fontSize={14}>{mod.self ? "Y" : "N"}</text>
            <text x="255" y={y + 7} textAnchor="middle" fill={mod.pkg ? "#10b981" : "#475569"} fontSize={14}>{mod.pkg ? "Y" : "N"}</text>
            <text x="335" y={y + 7} textAnchor="middle" fill={mod.sub ? "#10b981" : "#475569"} fontSize={14}>{mod.sub ? "Y" : "N"}</text>
            <text x="405" y={y + 7} textAnchor="middle" fill={mod.world ? "#10b981" : "#475569"} fontSize={14}>{mod.world ? "Y" : "N"}</text>
          </g>
        );
      })}
      <text x="240" y="195" textAnchor="middle" fill="#fbbf24" fontSize={9} fontWeight="bold">Less visible (private) to More visible (public)</text>
    </svg>
  );
}

// Inheritance Tree Diagram
export function InheritanceTreeDiagram({ color }: DiagramProps) {
  return (
    <svg viewBox="0 0 480 250" className="w-full max-w-lg mx-auto my-4" style={{ minHeight: 200 }}>
      <defs>
        <marker id={`it-${color.replace("#","")}`} markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
          <polygon points="10 0, 0 3.5, 10 7" fill={color} />
        </marker>
      </defs>

      <rect x="170" y="10" width="140" height="40" rx={6} fill={`${color}25`} stroke={color} strokeWidth={2} />
      <text x="240" y="35" textAnchor="middle" fill="#e2e8f0" fontSize={13} fontWeight="bold" fontFamily="monospace">Person</text>

      <line x1="200" y1="50" x2="120" y2="90" stroke={color} strokeWidth={1.5} markerEnd={`url(#it-${color.replace("#","")})`} />
      <line x1="240" y1="50" x2="240" y2="90" stroke={color} strokeWidth={1.5} markerEnd={`url(#it-${color.replace("#","")})`} />
      <line x1="280" y1="50" x2="360" y2="90" stroke={color} strokeWidth={1.5} markerEnd={`url(#it-${color.replace("#","")})`} />

      <text x="155" y="75" fill="#94a3b8" fontSize={8}>extends</text>

      <rect x="40" y="90" width="130" height="40" rx={6} fill="#10b98115" stroke="#10b981" strokeWidth={1.5} />
      <text x="105" y="115" textAnchor="middle" fill="#e2e8f0" fontSize={12} fontFamily="monospace">Student</text>

      <rect x="175" y="90" width="130" height="40" rx={6} fill="#8b5cf615" stroke="#8b5cf6" strokeWidth={1.5} />
      <text x="240" y="115" textAnchor="middle" fill="#e2e8f0" fontSize={12} fontFamily="monospace">Employee</text>

      <rect x="310" y="90" width="130" height="40" rx={6} fill="#f59e0b15" stroke="#f59e0b" strokeWidth={1.5} />
      <text x="375" y="115" textAnchor="middle" fill="#e2e8f0" fontSize={12} fontFamily="monospace">Lecturer</text>

      <line x1="105" y1="130" x2="105" y2="160" stroke="#10b981" strokeWidth={1.5} markerEnd={`url(#it-${color.replace("#","")})`} />
      <rect x="30" y="160" width="150" height="35" rx={6} fill="#10b98110" stroke="#10b98180" strokeWidth={1} />
      <text x="105" y="182" textAnchor="middle" fill="#e2e8f0" fontSize={11} fontFamily="monospace">Postgraduate</text>

      <line x1="240" y1="130" x2="240" y2="160" stroke="#8b5cf6" strokeWidth={1.5} markerEnd={`url(#it-${color.replace("#","")})`} />
      <rect x="170" y="160" width="140" height="35" rx={6} fill="#8b5cf610" stroke="#8b5cf680" strokeWidth={1} />
      <text x="240" y="182" textAnchor="middle" fill="#e2e8f0" fontSize={11} fontFamily="monospace">Manager</text>

      <text x="240" y="222" textAnchor="middle" fill="#fbbf24" fontSize={9} fontWeight="bold">Student IS-A Person | Manager IS-A Employee IS-A Person</text>
      <text x="240" y="240" textAnchor="middle" fill="#94a3b8" fontSize={8}>Java: single inheritance - each class extends only ONE parent</text>
    </svg>
  );
}

// Thread Lifecycle Diagram
export function ThreadLifecycleDiagram({ color }: DiagramProps) {
  return (
    <svg viewBox="0 0 500 300" className="w-full max-w-xl mx-auto my-4" style={{ minHeight: 260 }}>
      <defs>
        <marker id={`tl-${color.replace("#","")}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
        </marker>
      </defs>

      <rect x="10" y="30" width="100" height="40" rx={8} fill={`${color}15`} stroke={color} strokeWidth={2} />
      <text x="60" y="55" textAnchor="middle" fill="#e2e8f0" fontSize={12} fontWeight="bold">NEW</text>
      <text x="60" y="82" textAnchor="middle" fill="#94a3b8" fontSize={8}>new Thread()</text>

      <line x1="110" y1="50" x2="150" y2="50" stroke="#94a3b8" strokeWidth={1.5} markerEnd={`url(#tl-${color.replace("#","")})`} />
      <text x="130" y="44" fill="#10b981" fontSize={8}>start()</text>

      <rect x="155" y="30" width="120" height="40" rx={8} fill="#10b98120" stroke="#10b981" strokeWidth={2} />
      <text x="215" y="55" textAnchor="middle" fill="#e2e8f0" fontSize={12} fontWeight="bold">RUNNABLE</text>
      <text x="215" y="82" textAnchor="middle" fill="#94a3b8" fontSize={8}>ready / running</text>

      <line x1="275" y1="50" x2="340" y2="30" stroke="#94a3b8" strokeWidth={1.5} markerEnd={`url(#tl-${color.replace("#","")})`} />
      <text x="300" y="30" fill="#f59e0b" fontSize={8}>lock wait</text>

      <rect x="345" y="10" width="110" height="40" rx={8} fill="#f59e0b15" stroke="#f59e0b" strokeWidth={1.5} />
      <text x="400" y="35" textAnchor="middle" fill="#e2e8f0" fontSize={11} fontWeight="bold">BLOCKED</text>
      <text x="400" y="60" textAnchor="middle" fill="#94a3b8" fontSize={7}>waiting for lock</text>

      <line x1="400" y1="50" x2="275" y2="50" stroke="#f59e0b80" strokeWidth={1} strokeDasharray="4,3" markerEnd={`url(#tl-${color.replace("#","")})`} />

      <line x1="215" y1="70" x2="120" y2="140" stroke="#94a3b8" strokeWidth={1.5} markerEnd={`url(#tl-${color.replace("#","")})`} />
      <text x="140" y="110" fill="#8b5cf6" fontSize={8}>wait()</text>

      <rect x="40" y="140" width="120" height="40" rx={8} fill="#8b5cf615" stroke="#8b5cf6" strokeWidth={1.5} />
      <text x="100" y="165" textAnchor="middle" fill="#e2e8f0" fontSize={11} fontWeight="bold">WAITING</text>
      <text x="100" y="190" textAnchor="middle" fill="#94a3b8" fontSize={7}>waiting indefinitely</text>

      <line x1="215" y1="70" x2="300" y2="140" stroke="#94a3b8" strokeWidth={1.5} markerEnd={`url(#tl-${color.replace("#","")})`} />
      <text x="270" y="110" fill="#ec4899" fontSize={8}>sleep(t)</text>

      <rect x="250" y="140" width="150" height="40" rx={8} fill="#ec489915" stroke="#ec4899" strokeWidth={1.5} />
      <text x="325" y="165" textAnchor="middle" fill="#e2e8f0" fontSize={11} fontWeight="bold">TIMED_WAITING</text>
      <text x="325" y="190" textAnchor="middle" fill="#94a3b8" fontSize={7}>sleep(t), wait(t), join(t)</text>

      <line x1="100" y1="140" x2="180" y2="70" stroke="#8b5cf680" strokeWidth={1} strokeDasharray="4,3" markerEnd={`url(#tl-${color.replace("#","")})`} />
      <text x="120" y="125" fill="#10b981" fontSize={7}>notify()</text>

      <line x1="325" y1="140" x2="250" y2="70" stroke="#ec489980" strokeWidth={1} strokeDasharray="4,3" markerEnd={`url(#tl-${color.replace("#","")})`} />
      <text x="300" y="125" fill="#10b981" fontSize={7}>timeout</text>

      <rect x="155" y="230" width="130" height="40" rx={8} fill="#ef444415" stroke="#ef4444" strokeWidth={2} />
      <text x="220" y="255" textAnchor="middle" fill="#e2e8f0" fontSize={12} fontWeight="bold">TERMINATED</text>
      <text x="220" y="282" textAnchor="middle" fill="#94a3b8" fontSize={8}>run() completes</text>

      <line x1="215" y1="70" x2="220" y2="230" stroke="#ef444480" strokeWidth={1.5} markerEnd={`url(#tl-${color.replace("#","")})`} />

      <text x="250" y="298" textAnchor="middle" fill="#fbbf24" fontSize={8} fontWeight="bold">Asked in CSC 2000 2018 and 2019 exams!</text>
    </svg>
  );
}

// Try-Catch-Finally Flow Diagram
export function TryCatchFinallyDiagram({ color }: DiagramProps) {
  return (
    <svg viewBox="0 0 400 320" className="w-full max-w-md mx-auto my-4" style={{ minHeight: 280 }}>
      <defs>
        <marker id={`tcf-${color.replace("#","")}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
        </marker>
      </defs>

      <rect x="60" y="10" width="280" height="45" rx={6} fill={`${color}15`} stroke={color} strokeWidth={1.5} />
      <text x="200" y="38" textAnchor="middle" fill="#e2e8f0" fontSize={12} fontWeight="bold">try {"{ risky code }"}</text>

      <polygon points="200,70 270,100 200,130 130,100" fill={`${color}10`} stroke={color} strokeWidth={1.5} />
      <text x="200" y="98" textAnchor="middle" fill="#e2e8f0" fontSize={10}>Exception?</text>

      <line x1="270" y1="100" x2="340" y2="100" stroke="#10b981" strokeWidth={1.5} markerEnd={`url(#tcf-${color.replace("#","")})`} />
      <text x="295" y="94" fill="#10b981" fontSize={9}>No</text>
      <rect x="300" y="85" width="80" height="30" rx={4} fill="#10b98115" stroke="#10b98180" strokeWidth={1} />
      <text x="340" y="104" textAnchor="middle" fill="#e2e8f0" fontSize={9}>Continue</text>

      <line x1="200" y1="130" x2="200" y2="155" stroke="#ef4444" strokeWidth={1.5} markerEnd={`url(#tcf-${color.replace("#","")})`} />
      <text x="215" y="145" fill="#ef4444" fontSize={9}>Yes</text>

      <rect x="60" y="155" width="280" height="45" rx={6} fill="#ef444415" stroke="#ef4444" strokeWidth={1.5} />
      <text x="200" y="183" textAnchor="middle" fill="#e2e8f0" fontSize={12} fontWeight="bold">catch {"{ handle error }"}</text>

      <line x1="200" y1="200" x2="200" y2="225" stroke="#94a3b8" strokeWidth={1.5} markerEnd={`url(#tcf-${color.replace("#","")})`} />
      <rect x="60" y="225" width="280" height="45" rx={6} fill="#f59e0b15" stroke="#f59e0b" strokeWidth={2} />
      <text x="200" y="253" textAnchor="middle" fill="#e2e8f0" fontSize={12} fontWeight="bold">finally {"{ always runs }"}</text>

      <line x1="200" y1="270" x2="200" y2="290" stroke="#94a3b8" strokeWidth={1.5} markerEnd={`url(#tcf-${color.replace("#","")})`} />
      <rect x="140" y="290" width="120" height="25" rx={12} fill={`${color}20`} stroke={color} strokeWidth={1} />
      <text x="200" y="307" textAnchor="middle" fill="#e2e8f0" fontSize={10}>Continue</text>

      <line x1="340" y1="115" x2="340" y2="248" stroke="#10b98180" strokeWidth={1} strokeDasharray="4,3" />
      <text x="350" y="200" fill="#10b981" fontSize={8}>also goes</text>
      <text x="350" y="212" fill="#10b981" fontSize={8}>to finally</text>
    </svg>
  );
}

// Diagram Router
export function DiagramView({ diagramId, color }: { diagramId: string; color: string }) {
  const diagrams: Record<string, React.FC<DiagramProps>> = {
    "integer-division": IntegerDivisionDiagram,
    "switch-fallthrough": SwitchFallthroughDiagram,
    "loop-comparison": LoopComparisonDiagram,
    "array-memory": ArrayMemoryDiagram,
    "class-vs-object": ClassVsObjectDiagram,
    "access-modifiers": AccessModifiersDiagram,
    "inheritance-tree": InheritanceTreeDiagram,
    "thread-lifecycle": ThreadLifecycleDiagram,
    "try-catch-finally": TryCatchFinallyDiagram,
  };

  const Component = diagrams[diagramId];
  if (!Component) return null;
  return <Component color={color} />;
}

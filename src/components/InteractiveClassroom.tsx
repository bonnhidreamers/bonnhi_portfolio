import { useState } from 'react';
import { Play, RotateCcw, Sparkles, Terminal } from 'lucide-react';
import { LESSON_MODULES } from '../data/content';

interface ExecutionResult {
  logs: string[];
  error: string | null;
  durationMs: number;
}

function executeSnippet(source: string): ExecutionResult {
  const logs: string[] = [];
  const start = performance.now();

  const customConsole = {
    log: (...args: unknown[]) => {
      logs.push(
        args
          .map((arg) =>
            typeof arg === 'object' && arg !== null
              ? JSON.stringify(arg)
              : String(arg)
          )
          .join(' ')
      );
    },
  };

  try {
    const runner = new Function('console', `"use strict";\n${source}`);
    runner(customConsole);
    const durationMs = Math.max(0.1, Number((performance.now() - start).toFixed(2)));
    return { logs, error: null, durationMs };
  } catch (err) {
    const durationMs = Math.max(0.1, Number((performance.now() - start).toFixed(2)));
    const message = err instanceof Error ? err.message : 'Execution error';
    return { logs, error: message, durationMs };
  }
}

export function InteractiveClassroom() {
  const [activeId, setActiveId] = useState(LESSON_MODULES[0].id);
  const activeLesson =
    LESSON_MODULES.find((lesson) => lesson.id === activeId) ?? LESSON_MODULES[0];

  const [codeByLesson, setCodeByLesson] = useState<Record<string, string>>(() =>
    Object.fromEntries(LESSON_MODULES.map((m) => [m.id, m.starterCode]))
  );
  const [output, setOutput] = useState<ExecutionResult>(() =>
    executeSnippet(LESSON_MODULES[0].starterCode)
  );
  const [showingSolution, setShowingSolution] = useState(false);

  const currentCode = codeByLesson[activeLesson.id] ?? activeLesson.starterCode;

  const handleSelectLesson = (id: string) => {
    const next = LESSON_MODULES.find((m) => m.id === id);
    if (!next) return;
    setActiveId(id);
    setShowingSolution(false);
    const code = codeByLesson[id] ?? next.starterCode;
    setOutput(executeSnippet(code));
  };

  const handleRun = () => {
    setOutput(executeSnippet(currentCode));
  };

  const handleReset = () => {
    setShowingSolution(false);
    setCodeByLesson((prev) => ({
      ...prev,
      [activeLesson.id]: activeLesson.starterCode,
    }));
    setOutput(executeSnippet(activeLesson.starterCode));
  };

  const handleLoadSolution = () => {
    setShowingSolution(true);
    setCodeByLesson((prev) => ({
      ...prev,
      [activeLesson.id]: activeLesson.solutionCode,
    }));
    setOutput(executeSnippet(activeLesson.solutionCode));
  };

  return (
    <section
      id="teaching"
      className="py-20 border-t border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#2563EB] tracking-wide mb-2">
            Interactive Classroom
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
            Try a five-minute lesson straight from my syllabus.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Every concept I teach on the road starts with a small, concrete mental model. Edit any snippet below and run it right in your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Lesson Selector Column */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {LESSON_MODULES.map((lesson) => {
              const isSelected = lesson.id === activeLesson.id;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => handleSelectLesson(lesson.id)}
                  className={`text-left p-5 rounded-xl border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isSelected
                      ? 'bg-white dark:bg-slate-900 border-[#2563EB] shadow-sm'
                      : 'bg-white/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                    <span className="font-code tabular-nums font-medium text-[#2563EB]">
                      {lesson.number}. {lesson.locationContext}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {lesson.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lesson.summary}
                  </p>
                </button>
              );
            })}

            <div className="mt-auto p-5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-1">
                Exercise Prompt
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeLesson.prompt}
              </p>
            </div>
          </div>

          {/* Code Editor & Output Sandbox */}
          <div className="lg:col-span-7 flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
              <div className="flex items-center gap-2 text-xs font-code text-slate-600 dark:text-slate-300">
                <Terminal className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <span>{activeLesson.number}_playground.js</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-md hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>

                <button
                  type="button"
                  onClick={handleLoadSolution}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showingSolution
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Load Solution</span>
                </button>

                <button
                  type="button"
                  onClick={handleRun}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Run Code</span>
                </button>
              </div>
            </div>

            {/* Editable Code Surface */}
            <label htmlFor="lesson-code-editor" className="sr-only">
              JavaScript code editor
            </label>
            <textarea
              id="lesson-code-editor"
              value={currentCode}
              onChange={(e) => {
                const value = e.target.value;
                setShowingSolution(false);
                setCodeByLesson((prev) => ({
                  ...prev,
                  [activeLesson.id]: value,
                }));
              }}
              spellCheck={false}
              rows={13}
              className="w-full p-4 font-code text-[13px] leading-relaxed bg-[#0F172A] text-slate-100 resize-y focus:outline-none"
            />

            {/* Output Console */}
            <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  Console Output
                </span>
                <span className="font-code tabular-nums">
                  Executed in {output.durationMs} ms
                </span>
              </div>

              {output.error ? (
                <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 font-code text-xs">
                  Error: {output.error}
                </div>
              ) : output.logs.length === 0 ? (
                <p className="font-code text-xs text-slate-500 dark:text-slate-400">
                  No output logged. Add a console.log(...) statement and click Run Code.
                </p>
              ) : (
                <div className="space-y-1 font-code text-xs text-slate-800 dark:text-slate-200">
                  {output.logs.map((line, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-slate-400 select-none tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="break-all">{line}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

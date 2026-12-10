import { useState } from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw, ShieldCheck, AlertTriangle } from 'lucide-react';

interface LedgerEntry {
  id: string;
  key: string;
  type: 'DEBIT' | 'CREDIT';
  account: string;
  amount: number;
}

const LEDGER_STAGES = ['Idempotency Key', 'Balance Aggregation', 'ACID Transaction', 'Ledger Commit'];
const SERVIQ_STAGES = ['API Gateway', 'Service Write', 'RabbitMQ Bus', 'Worker / AI'];

export function EngineeringPlayground() {
  const [mode, setMode] = useState<'ledger' | 'serviq'>('ledger');
  const [activeStage, setActiveStage] = useState<number>(-1);

  // Ledger simulation state
  const [senderBalance, setSenderBalance] = useState(1000);
  const [recipientBalance, setRecipientBalance] = useState(250);
  const [seenKeys, setSeenKeys] = useState<Record<string, string>>({});
  const [currentKey, setCurrentKey] = useState('idem_tx_101');
  const [ledgerLogs, setLedgerLogs] = useState<string[]>([
    '[INIT] Account A = 1000 | Account B = 250 (derived from ledger)',
  ]);
  const [entries, setEntries] = useState<LedgerEntry[]>([
    { id: '0', key: 'seed_01', type: 'CREDIT', account: 'Account A', amount: 1000 },
    { id: '1', key: 'seed_02', type: 'CREDIT', account: 'Account B', amount: 250 },
  ]);

  // ServiQ simulation state
  const [serviqLogs, setServiqLogs] = useState<string[]>([
    '[READY] API Gateway :8080 • 9 microservices • RabbitMQ online',
  ]);

  const runTransfer = (amount: number, reuseLastKey: boolean) => {
    const key =
      reuseLastKey && Object.keys(seenKeys).length > 0
        ? Object.keys(seenKeys)[Object.keys(seenKeys).length - 1]
        : currentKey;

    if (seenKeys[key]) {
      setActiveStage(0);
      setLedgerLogs((prev) => [
        `[IDEMPOTENT HIT] "${key}" cached -> 200 OK (0 new debits).`,
        ...prev,
      ]);
      return;
    }

    if (amount > senderBalance) {
      setActiveStage(1);
      setLedgerLogs((prev) => [
        `[422 ROLLBACK] "${key}": Balance ${senderBalance} < ${amount}. Aborted.`,
        ...prev,
      ]);
      setCurrentKey(`idem_tx_${102 + Object.keys(seenKeys).length}`);
      return;
    }

    setActiveStage(3);
    setSenderBalance((b) => b - amount);
    setRecipientBalance((b) => b + amount);
    setSeenKeys((prev) => ({ ...prev, [key]: 'COMMITTED' }));
    setEntries((prev) => [
      { id: `${prev.length + 1}`, key, type: 'CREDIT', account: 'Account B', amount },
      { id: `${prev.length}`, key, type: 'DEBIT', account: 'Account A', amount },
      ...prev,
    ]);
    setLedgerLogs((prev) => [
      `[201 COMMITTED] "${key}": -${amount} A, +${amount} B (ACID).`,
      ...prev,
    ]);
    setCurrentKey(`idem_tx_${102 + Object.keys(seenKeys).length}`);
  };

  const resetLedger = () => {
    setActiveStage(-1);
    setSenderBalance(1000);
    setRecipientBalance(250);
    setSeenKeys({});
    setCurrentKey('idem_tx_101');
    setEntries([
      { id: '0', key: 'seed_01', type: 'CREDIT', account: 'Account A', amount: 1000 },
      { id: '1', key: 'seed_02', type: 'CREDIT', account: 'Account B', amount: 250 },
    ]);
    setLedgerLogs(['[RESET] Ledger restored to initial state.']);
  };

  const runServiqEvent = (type: 'booking' | 'review') => {
    setActiveStage(3);
    if (type === 'booking') {
      setServiqLogs((prev) => [
        '[4] Notification Worker sent email via RabbitMQ `booking.created`.',
        '[3] Booking Service wrote to isolated MongoDB #2 + published event.',
        '[1-2] API Gateway verified JWT/RBAC -> Booking Service.',
        ...prev,
      ]);
    } else {
      setServiqLogs((prev) => [
        '[4] Admin alerted with flagged review.',
        '[3] LangChain Sentiment Worker scored NEGATIVE (0.14).',
        '[1-2] API Gateway -> Review Service -> RabbitMQ `review.submitted`.',
        ...prev,
      ]);
    }
  };

  const stages = mode === 'ledger' ? LEDGER_STAGES : SERVIQ_STAGES;

  return (
    <section id="playground" className="border-b border-[#242424] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#242424] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C5F946]">
              05 // Interactive Simulation
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F1EFE7] sm:text-4xl">
              Engineering Playground
            </h2>
          </div>
          <div className="flex items-center gap-1 border border-[#2A2A2A] bg-[#141414] p-1" role="tablist" aria-label="Choose simulation">
            {(['ledger', 'serviq'] as const).map((tab) => {
              const active = mode === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setMode(tab);
                    setActiveStage(-1);
                  }}
                  className={`relative px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                    active ? 'text-[#0C0C0C] font-semibold' : 'text-[#A3A3A3] hover:text-[#F1EFE7]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="playground-mode-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-[#C5F946]"
                    />
                  )}
                  <span className="relative z-10">
                    {tab === 'ledger' ? 'Double-Entry Ledger' : 'ServiQ Event Bus'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated 4-Stage Pipeline Tracer */}
        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {stages.map((stage, idx) => {
            const passed = activeStage >= idx;
            const current = activeStage === idx;
            return (
              <motion.div
                key={stage}
                animate={{
                  borderColor: current ? '#C5F946' : passed ? '#4D6B18' : '#262626',
                  backgroundColor: current ? '#1B2210' : '#131313',
                }}
                transition={{ duration: 0.2 }}
                className="border p-3"
              >
                <span className={`font-mono text-[10px] ${passed ? 'text-[#C5F946]' : 'text-[#666666]'}`}>
                  STAGE 0{idx + 1}
                </span>
                <p className="mt-1 font-mono text-xs font-medium text-[#F1EFE7]">{stage}</p>
              </motion.div>
            );
          })}
        </div>

        {mode === 'ledger' ? (
          <div className="mt-5 grid gap-5 lg:grid-cols-12">
            <div className="border border-[#282828] bg-[#131313] p-5 lg:col-span-6">
              <div className="flex items-center justify-between border-b border-[#242424] pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#F1EFE7]">
                  Transfer Controls
                </span>
                <button
                  type="button"
                  onClick={resetLedger}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8E8E8E] hover:text-[#C5F946]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="border border-[#262626] bg-[#181818] p-3.5">
                  <p className="font-mono text-[11px] uppercase text-[#8E8E8E]">Account A</p>
                  <p className="mt-1 font-display text-2xl font-bold text-[#F1EFE7]">{senderBalance}</p>
                </div>
                <div className="border border-[#262626] bg-[#181818] p-3.5">
                  <p className="font-mono text-[11px] uppercase text-[#8E8E8E]">Account B</p>
                  <p className="mt-1 font-display text-2xl font-bold text-[#C5F946]">{recipientBalance}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => runTransfer(150, false)}
                  className="inline-flex items-center gap-2 bg-[#C5F946] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0C0C0C]"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Transfer 150 ({currentKey})</span>
                </button>
                <button
                  type="button"
                  onClick={() => runTransfer(150, true)}
                  disabled={Object.keys(seenKeys).length === 0}
                  className="inline-flex items-center gap-2 border border-[#323232] bg-[#1B1B1B] px-3.5 py-2 font-mono text-xs text-[#F1EFE7] disabled:opacity-40 hover:border-[#C5F946]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C5F946]" aria-hidden="true" />
                  <span>Retry Key</span>
                </button>
                <button
                  type="button"
                  onClick={() => runTransfer(2000, false)}
                  className="inline-flex items-center gap-2 border border-[#323232] bg-[#1B1B1B] px-3.5 py-2 font-mono text-xs text-[#FBBF24] hover:border-[#FBBF24]"
                >
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Overdraft</span>
                </button>
              </div>

              <div className="mt-4 max-h-32 space-y-1 overflow-y-auto border border-[#222222] bg-[#0C0C0C] p-3 font-mono text-xs">
                {ledgerLogs.map((log, i) => (
                  <p key={i} className={i === 0 ? 'text-[#C5F946]' : 'text-[#8E8E8E]'}>
                    {log}
                  </p>
                ))}
              </div>
            </div>

            <div className="border border-[#282828] bg-[#131313] p-5 lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#F1EFE7]">
                Immutable Ledger ({entries.length} records)
              </p>
              <div className="mt-3 max-h-64 space-y-2 overflow-y-auto pr-1">
                {entries.map((e) => (
                  <motion.div
                    key={e.id}
                    initial={{ opacity: 1, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center justify-between border border-[#242424] bg-[#181818] px-3 py-2 font-mono text-xs"
                  >
                    <div>
                      <span
                        className={`mr-2 px-1.5 py-0.5 text-[10px] font-semibold ${
                          e.type === 'DEBIT'
                            ? 'bg-[#F87171]/15 text-[#F87171]'
                            : 'bg-[#C5F946]/15 text-[#C5F946]'
                        }`}
                      >
                        {e.type}
                      </span>
                      <span className="text-[#F1EFE7]">{e.account}</span>
                      <span className="ml-2 text-[#7A7A7A]">({e.key})</span>
                    </div>
                    <span className="font-semibold text-[#F1EFE7]">
                      {e.type === 'DEBIT' ? `-${e.amount}` : `+${e.amount}`}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5 grid gap-5 lg:grid-cols-12">
            <div className="flex flex-col justify-center gap-3 border border-[#282828] bg-[#131313] p-5 lg:col-span-5">
              <button
                type="button"
                onClick={() => runServiqEvent('booking')}
                className="inline-flex items-center justify-center gap-2 bg-[#C5F946] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#0C0C0C]"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Trigger Booking Event</span>
              </button>
              <button
                type="button"
                onClick={() => runServiqEvent('review')}
                className="inline-flex items-center justify-center gap-2 border border-[#323232] bg-[#1B1B1B] px-4 py-3 font-mono text-xs uppercase tracking-wider text-[#F1EFE7] hover:border-[#C5F946]"
              >
                <Play className="h-3.5 w-3.5 text-[#C5F946]" aria-hidden="true" />
                <span>Trigger Negative Review (LangChain)</span>
              </button>
            </div>

            <div className="border border-[#282828] bg-[#131313] p-5 lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-wider text-[#F1EFE7]">
                Distributed Service Trace
              </p>
              <div className="mt-3 max-h-48 space-y-1.5 overflow-y-auto border border-[#222222] bg-[#0C0C0C] p-3 font-mono text-xs">
                {serviqLogs.map((log, idx) => (
                  <p key={idx} className={idx < 3 && activeStage >= 0 ? 'text-[#C5F946]' : 'text-[#8E8E8E]'}>
                    {log}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

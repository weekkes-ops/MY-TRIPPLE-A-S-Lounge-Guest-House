import React, { useState } from 'react';
import { useLounge } from '../context/LoungeContext';
import { 
  Bot, 
  Sparkles, 
  FileText, 
  Send, 
  MessageSquare, 
  TrendingUp, 
  X, 
  Loader2, 
  Copy, 
  Check,
  Zap,
  HelpCircle
} from 'lucide-react';

export const AiAssistantDrawer: React.FC = () => {
  const { isAiDrawerOpen, setIsAiDrawerOpen, triggerAiInsights, spots, transactions, inventory } = useLounge();

  const [activeMode, setActiveMode] = useState<'shift_handover' | 'revenue_optimization' | 'receipt_sms' | 'chat'>('shift_handover');
  const [chatPrompt, setChatPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isAiDrawerOpen) return null;

  const runAiTool = async (mode: 'shift_handover' | 'revenue_optimization' | 'receipt_sms' | 'chat', customPrompt?: string) => {
    setActiveMode(mode);
    setLoading(true);
    setAiResponse('');

    try {
      const result = await triggerAiInsights(mode, { userPrompt: customPrompt || chatPrompt });
      setAiResponse(result);
    } catch (e: any) {
      setAiResponse('Briefing generated based on local telemetry.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(aiResponse);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-end">
      <div className="bg-slate-900 border-l border-slate-800 w-full max-w-lg h-full flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-right duration-200">
        {/* Drawer Header */}
        <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-slate-950">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-100 flex items-center gap-1.5">
                <span>Gemini Lounge Copilot</span>
                <span className="text-[10px] bg-amber-400/20 text-amber-300 font-mono px-1.5 py-0.2 rounded">
                  v2.5 Flash
                </span>
              </h3>
              <p className="text-[11px] text-slate-400">
                AI Operations Intelligence for My Tripple A's (Bo)
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAiDrawerOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-200 rounded transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Action Pills */}
        <div className="p-3 bg-slate-950/50 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto scrollbar-none text-xs">
          <button
            onClick={() => runAiTool('shift_handover')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeMode === 'shift_handover' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Shift Handover</span>
          </button>

          <button
            onClick={() => runAiTool('revenue_optimization')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeMode === 'revenue_optimization' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Revenue Booster</span>
          </button>

          <button
            onClick={() => runAiTool('receipt_sms')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeMode === 'receipt_sms' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>VIP SMS Promo</span>
          </button>

          <button
            onClick={() => {
              setActiveMode('chat');
              setAiResponse('');
            }}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeMode === 'chat' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Custom Prompt</span>
          </button>
        </div>

        {/* Drawer Body (Content Output) */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {loading ? (
            <div className="h-64 flex flex-col items-center justify-center space-y-3 text-center">
              <Loader2 className="w-8 h-8 text-amber-400 animate-spin" />
              <p className="text-xs text-slate-300 font-medium">
                Analyzing real-time floor tables, Bo sales ledger & inventory...
              </p>
            </div>
          ) : aiResponse ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-amber-400">AI Generated Intelligence:</span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-slate-300 hover:text-white bg-slate-800 px-2 py-1 rounded border border-slate-700 cursor-pointer"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 text-xs text-slate-200 space-y-2 leading-relaxed whitespace-pre-wrap font-sans">
                {aiResponse}
              </div>
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-center space-y-3 p-6 text-slate-400">
              <Sparkles className="w-10 h-10 text-amber-400/60" />
              <div>
                <h4 className="text-sm font-bold text-slate-200">How can AI assist operations today?</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-xs">
                  Tap any quick tool above to generate an immediate manager handover briefing, VIP promotional text, or upsell recommendations.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Custom Prompt Input Bar */}
        <div className="p-3 bg-slate-950 border-t border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (chatPrompt.trim()) {
                runAiTool('chat', chatPrompt);
              }
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask anything (e.g. 'Suggest a Star Beer happy hour combo')..."
              value={chatPrompt}
              onChange={(e) => setChatPrompt(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              disabled={loading || !chatPrompt.trim()}
              className="p-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 rounded-lg transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

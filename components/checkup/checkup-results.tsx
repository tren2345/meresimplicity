'use client'

import { useMemo, useState } from 'react'
import { useCheckup } from './checkup-context'
import { calculateCheckupResults } from '@/lib/checkup-scoring'
import { Check, Target, Lightbulb, AlertTriangle, ShieldCheck, Download, Calendar } from 'lucide-react'
import { MagneticButton } from '@/components/magnetic-button'
import { Reveal } from '@/components/reveal'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts'

export function CheckupResultsDashboard() {
  const { data } = useCheckup()
  const displayResults = useMemo(() => calculateCheckupResults(data), [data])
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false)

  const chartData = [
    { subject: 'Digital', A: displayResults.scores.digitalMaturity, fullMark: 100 },
    { subject: 'Sales', A: displayResults.scores.salesPerformance, fullMark: 100 },
    { subject: 'Marketing', A: displayResults.scores.marketing, fullMark: 100 },
    { subject: 'Operations', A: displayResults.scores.operations, fullMark: 100 },
    { subject: 'CX', A: displayResults.scores.customerExperience, fullMark: 100 },
    { subject: 'Tech', A: displayResults.scores.technology, fullMark: 100 },
    { subject: 'Security', A: displayResults.scores.security, fullMark: 100 },
    { subject: 'AI', A: displayResults.scores.aiReadiness, fullMark: 100 },
    { subject: 'Growth', A: displayResults.scores.growthPotential, fullMark: 100 },
  ]

  const handleDownloadPDF = async () => {
    setIsGeneratingPDF(true)
    try {
      const res = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data, results: displayResults })
      });
      
      if (!res.ok) throw new Error('Failed to generate PDF');

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      
      // Trigger download
      const a = document.createElement('a');
      a.href = url;
      a.download = `business-report.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF Download Error:", err);
      alert("Failed to generate PDF report. Please try again.");
    } finally {
      setIsGeneratingPDF(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl w-full animate-fade space-y-16 py-12 px-4">
      {/* Header */}
      <div className="text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase mb-6 text-gray-700">
            <ShieldCheck className="w-3 h-3 text-green-600" />
            Evaluation Complete
          </div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl mb-6 text-gray-900">
            Your Business Blueprint.
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We have generated your personalized Business Evaluation Report. Review your interactive dashboard below, or download the full PDF to share with your team.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={handleDownloadPDF}
              disabled={isGeneratingPDF}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800 disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              {isGeneratingPDF ? 'Generating PDF...' : 'Download Full PDF Report'}
            </button>
          </div>
        </Reveal>
      </div>

      {/* Main Score & Radar Chart */}
      <Reveal delay={100}>
        <div className="grid gap-8 lg:grid-cols-2">
          
          {/* Radial Chart for Overall Score */}
          <div className="rounded-[2rem] border border-gray-200 bg-gray-900 p-8 text-white flex flex-col items-center justify-center text-center relative overflow-hidden h-[450px]">
            <h3 className="font-mono text-sm tracking-widest uppercase mb-8 opacity-80">Business Health Score</h3>
            
            <div className="relative size-48 flex items-center justify-center">
              <svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-20" />
                <circle 
                  cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="4" 
                  strokeDasharray={`${displayResults.overallScore * 2.83} 283`}
                  className="animate-[stroke-dasharray_1.5s_ease-out]"
                />
              </svg>
              <div className="flex flex-col items-center justify-center">
                <span className="text-6xl font-bold tracking-tighter">{displayResults.overallScore}</span>
                <span className="text-xs font-mono uppercase tracking-widest mt-1 opacity-70">/ 100</span>
              </div>
            </div>
            
            <div className="mt-8 space-y-2 max-w-sm">
               {displayResults.insights.map((insight: string, i: number) => (
                  <p key={i} className="text-xs opacity-80 leading-relaxed">
                    {insight}
                  </p>
               ))}
            </div>
          </div>

          {/* Radar Chart */}
          <div className="rounded-[2rem] border border-gray-200 bg-white p-8 h-[450px] flex flex-col shadow-sm">
            <h3 className="font-mono text-xs font-bold tracking-widest uppercase mb-4 text-gray-900">Category Balance</h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#374151', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Score" dataKey="A" stroke="#111827" fill="#111827" fillOpacity={0.1} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </Reveal>

      {/* SWOT Analysis */}
      <Reveal delay={200}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h4 className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest uppercase mb-4 text-green-600">
              <Check className="w-4 h-4" /> Strengths
            </h4>
            <ul className="space-y-3">
              {displayResults.strengths.map((s: string, i: number) => <li key={i} className="text-sm text-gray-600 leading-relaxed">{s}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h4 className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest uppercase mb-4 text-red-500">
              <AlertTriangle className="w-4 h-4" /> Weaknesses
            </h4>
            <ul className="space-y-3">
              {displayResults.weaknesses.map((s: string, i: number) => <li key={i} className="text-sm text-gray-600 leading-relaxed">{s}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h4 className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest uppercase mb-4 text-blue-500">
              <Target className="w-4 h-4" /> Opportunities
            </h4>
            <ul className="space-y-3">
              {displayResults.opportunities.map((s: string, i: number) => <li key={i} className="text-sm text-gray-600 leading-relaxed">{s}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h4 className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest uppercase mb-4 text-orange-500">
              <Lightbulb className="w-4 h-4" /> Threats
            </h4>
            <ul className="space-y-3">
              {displayResults.threats.map((s: string, i: number) => <li key={i} className="text-sm text-gray-600 leading-relaxed">{s}</li>)}
            </ul>
          </div>
        </div>
      </Reveal>

      {/* Action Roadmap */}
      <Reveal delay={250}>
        <div className="rounded-[2rem] border border-gray-200 bg-white p-8 shadow-sm">
          <h3 className="font-mono text-xs font-bold tracking-widest uppercase mb-6 text-gray-900">Action Roadmap</h3>
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-semibold mb-2 text-gray-700">First 30 Days (Quick Wins)</h4>
              <div className="flex flex-wrap gap-2">
                {displayResults.priorities.quickWins.map((p: string, i: number) => <span key={i} className="bg-gray-100 text-gray-800 border border-gray-200 px-3 py-1.5 rounded-full text-xs font-medium">{p}</span>)}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold mb-2 text-gray-700">30-60 Days (High Impact)</h4>
              <div className="flex flex-wrap gap-2">
                {displayResults.priorities.highImpact.map((p: string, i: number) => <span key={i} className="bg-gray-100 text-gray-800 border border-gray-200 px-3 py-1.5 rounded-full text-xs font-medium">{p}</span>)}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold mb-2 text-gray-700">60-90 Days (Scaling)</h4>
              <div className="flex flex-wrap gap-2">
                {displayResults.priorities.longTerm.map((p: string, i: number) => <span key={i} className="bg-gray-100 text-gray-800 border border-gray-200 px-3 py-1.5 rounded-full text-xs font-medium">{p}</span>)}
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Recommendations */}
      <Reveal delay={300}>
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <h3 className="text-2xl font-semibold tracking-tight text-gray-900">Service Recommendations</h3>
            <div className="h-px flex-1 bg-gray-200" />
          </div>
          
          <div className="grid gap-6 lg:grid-cols-2">
            {displayResults.recommendations.map((rec: any, i: number) => (
              <div key={i} className="rounded-[1.5rem] border border-gray-200 bg-white p-8 transition-colors hover:border-gray-300 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <span className="grid size-8 place-items-center rounded-full bg-gray-100 text-gray-900 font-mono text-xs font-bold">
                    {i + 1}
                  </span>
                  <h4 className="text-xl font-semibold text-gray-900">{rec.title}</h4>
                </div>
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-gray-500 block mb-1">Why it matters</span>
                    <p className="text-sm text-gray-700">{rec.why}</p>
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-gray-500 block mb-1">Expected Outcome</span>
                    <p className="text-sm text-gray-700">{rec.outcome}</p>
                  </div>
                  <div className="flex gap-4 pt-4 border-t border-gray-100">
                    <div className="flex-1 bg-gray-50 border border-gray-100 rounded-lg p-3 text-center">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 block mb-1">Impact</span>
                      <span className="text-xs font-semibold text-gray-900">{rec.impact}</span>
                    </div>
                    <div className="flex-1 bg-gray-50 border border-gray-100 rounded-lg p-3 text-center">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 block mb-1">Difficulty</span>
                      <span className="text-xs font-semibold text-gray-900">{rec.difficulty}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Next Steps CTA */}
      <Reveal delay={400}>
        <div className="rounded-[2rem] border border-gray-200 bg-gray-50 p-8 sm:p-12 text-center shadow-inner">
          <h3 className="font-serif text-3xl font-semibold tracking-tight mb-4 text-gray-900">
            Ready to take action?
          </h3>
          <p className="text-gray-600 max-w-xl mx-auto mb-10 leading-relaxed">
            Your PDF report has been emailed to you. Schedule a free strategy consultation to discuss your personalized roadmap and start building a stronger business foundation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <MagneticButton href={`mailto:hello@meresimplicity.com?subject=Strategy%20Session%20for%20${data.businessInfo.businessName || data.contactDetails.fullName}`} size="lg" className="bg-black text-white hover:bg-gray-800">
              <Calendar className="w-4 h-4 mr-2" />
              Book Strategy Session
            </MagneticButton>
            <MagneticButton href="/" size="lg" className="bg-white border border-gray-300 text-gray-900 hover:bg-gray-50">
              Return Home
            </MagneticButton>
          </div>
        </div>
      </Reveal>
    </div>
  )
}

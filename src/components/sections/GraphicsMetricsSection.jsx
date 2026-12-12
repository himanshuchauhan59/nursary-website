import React, { useRef, useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid
} from 'recharts';
import { schoolContent } from '../../data/schoolContent';
import AnimatedCounter from '../animations/AnimatedCounter';
import {
  useSmoothSectionScroll,
  useViewportMatch,
  TangramBlockGraphic
} from '../animations/ParallaxLayer';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function GraphicsMetricsSection() {
  const [activeChart, setActiveChart] = useState('results');
  const sectionRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const isDesktop = useViewportMatch('(min-width: 1024px)');
  const { smoothProgress } = useSmoothSectionScroll(sectionRef, ['start end', 'end start']);

  // Wooden Montessori tangrams crossing horizontally in opposite directions
  const archX = useTransform(smoothProgress, [0, 1], [-110, 130]);
  const archRotate = useTransform(smoothProgress, [0, 1], [-12, 18]);
  const triX = useTransform(smoothProgress, [0, 1], [120, -130]);
  const triRotate = useTransform(smoothProgress, [0, 1], [14, -18]);

  // Subtle opposing column convergence on desktop settling at 0 once centered
  const leftColX = useTransform(smoothProgress, [0, 0.36], [-32, 0]);
  const rightColX = useTransform(smoothProgress, [0, 0.36], [32, 0]);

  const { stats, resultsComparison, ratioDistribution, growthHistory } =
    schoolContent.academicMetrics;

  return (
    <section
      id="academics-data"
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-[#FAF7F0] border-b border-[#152C22]/12 overflow-x-clip"
    >
      {/* Opposing Tangram Wooden Block Backdrop Layers */}
      <motion.div
        style={prefersReduced ? {} : { x: archX, rotate: archRotate }}
        className="hidden md:block absolute top-14 left-[8%] opacity-75 pointer-events-none"
      >
        <TangramBlockGraphic variant="arch" className="w-24 h-24" />
      </motion.div>
      <motion.div
        style={prefersReduced ? {} : { x: triX, rotate: triRotate }}
        className="hidden md:block absolute bottom-12 right-[6%] opacity-80 pointer-events-none"
      >
        <TangramBlockGraphic variant="triangle" className="w-28 h-28" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#1D4ED8]">
              <span>Chapter IV</span>
              <span className="w-8 h-[1px] bg-[#1D4ED8]/60" />
              <span>Evidence & Outcomes</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#152C22] tracking-tight leading-[1.08]">
              Measured by Joy,{' '}
              <span className="italic font-normal text-[#1D4ED8]">Verified by Mastery</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#152C22]/75 leading-relaxed">
              Transparent annual outcomes tracking foundational literacy, small class intimacy, and family confidence across eighteen years.
            </p>
          </div>
        </div>

        {/* Clean Hairline Ledger Strip */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-y border-[#152C22]/15 divide-y md:divide-y-0 md:divide-x divide-[#152C22]/15 mb-14 bg-[#F6F1E7]/85 rounded-2xl overflow-hidden">
          {stats.map((stat, idx) => (
            <div key={idx} className="p-5 sm:p-6 flex flex-col justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#152C22]/55">
                {stat.label}
              </span>
              <div className="my-2.5">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix || ''}
                  suffix={stat.suffix || ''}
                  decimals={stat.value % 1 !== 0 ? 1 : 0}
                  className="text-3xl sm:text-4xl font-display font-bold text-[#152C22]"
                />
              </div>
              <span className="text-[11px] font-mono text-[#2F855A] font-medium">
                {stat.change}
              </span>
            </div>
          ))}
        </div>

        {/* Editorial Infographic Spread with Opposing Horizontal Convergence */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 4 Cols: Selector & Annotation Narrative */}
          <motion.div
            style={prefersReduced || !isDesktop ? {} : { x: leftColX }}
            className="lg:col-span-4 min-w-0 rounded-[28px] bg-[#152C22] text-[#FAF7F0] p-7 sm:p-8 flex flex-col justify-between will-change-transform"
          >
            <div className="space-y-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E89D16] block">
                Almanac Ledger Views
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold leading-snug">
                Inspect Our Academic & Ratio Benchmarks
              </h3>
              <p className="text-xs sm:text-sm text-[#F6F1E7]/75 leading-relaxed">
                Switch perspectives to review subject mastery percentiles, educator-to-child closeness, and multi-year community enrollment.
              </p>

              <div className="space-y-2.5 pt-3">
                {[
                  {
                    id: 'results',
                    code: '01',
                    title: 'Subject & Olympiad Mastery',
                    sub: 'Little Oak vs. National Benchmark'
                  },
                  {
                    id: 'ratio',
                    code: '02',
                    title: 'Educator Attention Ratio',
                    sub: 'Cohort cap across Nursery to Class 8'
                  },
                  {
                    id: 'growth',
                    code: '03',
                    title: '6-Year Community Growth',
                    sub: 'Enrolled scholars & applications'
                  }
                ].map((tab) => {
                  const isActive = activeChart === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveChart(tab.id)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#E89D16] text-[#152C22] border-[#E89D16] shadow-md'
                          : 'bg-white/[0.04] text-[#FAF7F0] border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-sm">{tab.title}</span>
                        <span className="font-mono text-[11px] opacity-70">{tab.code}</span>
                      </div>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          isActive ? 'text-[#152C22]/75' : 'text-[#F6F1E7]/55'
                        }`}
                      >
                        {tab.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 text-[11px] font-mono text-[#F6F1E7]/60">
              Audited Annual School Report · Academic Term 2025–26
            </div>
          </motion.div>

          {/* Right 8 Cols: Warm Botanical Paper Infographic Canvas */}
          <motion.div
            style={prefersReduced || !isDesktop ? {} : { x: rightColX }}
            className="lg:col-span-8 min-w-0 rounded-[28px] bg-[#F6F1E7] border border-[#152C22]/12 p-6 sm:p-9 flex flex-col justify-between will-change-transform"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#152C22]/10 mb-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#D15B3B]">
                  {activeChart === 'results'
                    ? 'Percentile Comparison'
                    : activeChart === 'ratio'
                    ? 'Classroom Intimacy'
                    : 'Retention & Trust Trajectory'}
                </span>
                <h4 className="font-display text-xl font-bold text-[#152C22]">
                  {activeChart === 'results'
                    ? 'Little Oak Cohort Scores vs. National Average'
                    : activeChart === 'ratio'
                    ? 'Maximum Students Per Educator by Wing'
                    : 'Annual Enrollment & Admissions Demand (2020–2026)'}
                </h4>
              </div>
              <span className="text-[11px] font-mono text-[#152C22]/55">
                {activeChart === 'results' ? 'UNIT: % SCORE' : activeChart === 'ratio' ? 'UNIT: SCHOLARS / TEACHER' : 'UNIT: STUDENTS'}
              </span>
            </div>

            <div className="h-[340px] sm:h-[380px] w-full">
              {activeChart === 'results' && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={resultsComparison}
                    margin={{ top: 10, right: 20, left: -10, bottom: 15 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(21,44,34,0.1)" vertical={false} />
                    <XAxis
                      dataKey="subject"
                      tick={{ fill: '#152C22', fontSize: 12, fontWeight: 600 }}
                      axisLine={{ stroke: 'rgba(21,44,34,0.2)' }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 100]}
                      tick={{ fill: '#152C22', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      unit="%"
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#152C22',
                        borderColor: '#1E3E30',
                        borderRadius: '12px',
                        color: '#FAF7F0',
                        fontSize: '12px'
                      }}
                    />
                    <Legend
                      wrapperStyle={{ paddingTop: '12px' }}
                      formatter={(value) => (
                        <span className="text-xs font-mono text-[#152C22]">
                          {value === 'school' ? 'Little Oak Average' : 'National Benchmark'}
                        </span>
                      )}
                    />
                    <Bar dataKey="school" fill="#D15B3B" radius={[6, 6, 0, 0]} isAnimationActive={false} />
                    <Bar dataKey="benchmark" fill="#C9C0AE" radius={[6, 6, 0, 0]} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              )}

              {activeChart === 'ratio' && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={ratioDistribution}
                    layout="vertical"
                    margin={{ top: 10, right: 30, left: 30, bottom: 15 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(21,44,34,0.1)" horizontal={false} />
                    <XAxis
                      type="number"
                      domain={[0, 26]}
                      tick={{ fill: '#152C22', fontSize: 11 }}
                      axisLine={{ stroke: 'rgba(21,44,34,0.2)' }}
                      unit=" kids"
                    />
                    <YAxis
                      dataKey="tier"
                      type="category"
                      tick={{ fill: '#152C22', fontSize: 12, fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#152C22',
                        borderColor: '#1E3E30',
                        borderRadius: '12px',
                        color: '#FAF7F0',
                        fontSize: '12px'
                      }}
                      formatter={(value) => [`1 Educator per ${value} Scholars`, 'Ratio']}
                    />
                    <Bar dataKey="ratio" fill="#2F855A" radius={[0, 8, 8, 0]} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              )}

              {activeChart === 'growth' && (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={growthHistory}
                    margin={{ top: 10, right: 20, left: 0, bottom: 15 }}
                  >
                    <defs>
                      <linearGradient id="oakStudents" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="5%" stopColor="#152C22" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#152C22" stopOpacity={0.0} />
                      </linearGradient>
                      <linearGradient id="oakApps" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="5%" stopColor="#E89D16" stopOpacity={0.45} />
                        <stop offset="95%" stopColor="#E89D16" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(21,44,34,0.1)" vertical={false} />
                    <XAxis
                      dataKey="year"
                      tick={{ fill: '#152C22', fontSize: 12, fontWeight: 600 }}
                      axisLine={{ stroke: 'rgba(21,44,34,0.2)' }}
                    />
                    <YAxis tick={{ fill: '#152C22', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#152C22',
                        borderColor: '#1E3E30',
                        borderRadius: '12px',
                        color: '#FAF7F0',
                        fontSize: '12px'
                      }}
                    />
                    <Legend
                      wrapperStyle={{ paddingTop: '12px' }}
                      formatter={(val) => (
                        <span className="text-xs font-mono text-[#152C22]">
                          {val === 'students' ? 'Enrolled Scholars' : 'Admissions Enquiries'}
                        </span>
                      )}
                    />
                    <Area
                      type="monotone"
                      dataKey="applications"
                      stroke="#E89D16"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#oakApps)"
                      isAnimationActive={false}
                    />
                    <Area
                      type="monotone"
                      dataKey="students"
                      stroke="#152C22"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#oakStudents)"
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import Head from 'next/head';

export default function Home() {
  // All data defined inline
  const primaryTargets = [
    { metric: 'Lead Generation', target: 25, stretch: 40 },
    { metric: 'Sales Conversations', target: 10, stretch: 15 },
    { metric: 'Proposals Sent', target: 5, stretch: 8 },
    { metric: 'Clients Acquired', target: 2, stretch: 3 },
    { metric: 'Content Published', target: 12, stretch: 16 },
    { metric: 'LinkedIn Connections', target: 150, stretch: 200 },
    { metric: 'Website Visitors', target: 500, stretch: 800 },
    { metric: 'Email Database', target: 50, stretch: 75 }
  ];

  const secondaryTargets = [
    { activity: 'Cold Outreach Emails', target: '100 personalized emails' },
    { activity: 'LinkedIn Posts', target: '20 posts (both founders)' },
    { activity: 'GitHub Updates', target: '4 repository highlights' },
    { activity: 'Portfolio Case Studies', target: '3 detailed case studies' },
    { activity: 'Networking Events', target: 'Attend 2, Speak at 1' },
    { activity: 'Partnership Discussions', target: '3 potential partners' },
    { activity: 'Product Demos', target: '2 video demos' }
  ];

  const weeks = [
    {
      week: 1, dates: 'Feb 3-9', theme: 'Foundation & Positioning', subtitle: 'Define, Document, Deploy',
      tasks: ['Define value proposition and ICP', 'Revamp website with clear CTAs', 'Create 3 portfolio case studies', 'Build cold email template library', 'Compile 100-person prospect list'],
      targets: ['Website conversion-optimized', '1 blog post published', '3 case studies completed', 'Outreach infrastructure ready'],
      yourHours: '20-25 hours', akashHours: '18-22 hours'
    },
    {
      week: 2, dates: 'Feb 10-16', theme: 'Outreach & Engagement', subtitle: 'Connect, Create, Convert',
      tasks: ['Send 100 personalized cold emails', 'Connect with 60+ prospects on LinkedIn', 'Create 3 blog posts + 1 tutorial video', 'Send follow-up emails', 'Schedule 3-5 discovery calls'],
      targets: ['100 cold emails sent', '60+ LinkedIn connections', '3 blog posts + 1 video', '3-5 calls scheduled', '5-10 qualified leads'],
      yourHours: '22-26 hours', akashHours: '18-22 hours'
    },
    {
      week: 3, dates: 'Feb 17-23', theme: 'Conversion & Partnerships', subtitle: 'Qualify, Propose, Partner',
      tasks: ['Conduct 5-8 discovery calls', 'Send 3-5 proposals', 'Reach out to 5 partners', 'Create 2 video demos', 'Write technical articles'],
      targets: ['5-8 calls completed', '3-5 proposals sent', '3 partnership discussions', '2 video demos', '2-3 opportunities in pipeline'],
      yourHours: '24-28 hours', akashHours: '19-23 hours'
    },
    {
      week: 4, dates: 'Feb 24 - Mar 3', theme: 'Closing & Scaling Prep', subtitle: 'Close, Optimize, Plan',
      tasks: ['Follow up on proposals', 'Negotiate and close 2 deals', 'Create onboarding docs', 'Document patterns', 'Plan Month 2'],
      targets: ['2 clients closed', 'Processes documented', 'Month 2 strategy defined', 'Pipeline healthy'],
      yourHours: '24-30 hours', akashHours: '19-24 hours'
    }
  ];

  const strategies = [
    { name: 'Content Marketing', effort: 40, activities: ['2 blog posts/week = 12 total', '1 video/week = 4 total', '3-4 LinkedIn posts/week'], impact: '300-500 visitors, 3-5 inbound leads' },
    { name: 'Direct Outreach', effort: 30, activities: ['100 cold emails', '150 LinkedIn connections', 'Daily engagement'], impact: '10-15 responses, 3-5 calls' },
    { name: 'Partnership Development', effort: 15, activities: ['Target agencies', '3 active partnerships', 'Referral agreements'], impact: '5-8 warm referrals' },
    { name: 'Product-Led Growth', effort: 10, activities: ['Free tools', 'Free consultations', 'Lead magnets'], impact: '10-15 qualified leads' },
    { name: 'Community & Networking', effort: 5, activities: ['Join 5 communities', 'Attend 2 events', 'Speak at 1 webinar'], impact: '5-10 warm connections' }
  ];

  const calendar = [
    { date: 'Mon, Feb 3', yourTasks: 'ICP definition, Value prop', akashTasks: 'Competitive analysis', joint: 'Strategy alignment (30 min)' },
    { date: 'Tue, Feb 4', yourTasks: 'Service offerings page', akashTasks: 'Pricing strategy', joint: 'Finalize positioning' },
    { date: 'Wed, Feb 5', yourTasks: 'Homepage redesign', akashTasks: 'Blog post #1, Analytics', joint: '-' },
    { date: 'Thu, Feb 6', yourTasks: 'Services page, Forms', akashTasks: 'SEO optimization', joint: 'Website review (30 min)' },
    { date: 'Fri, Feb 7', yourTasks: 'Case study #1', akashTasks: 'Email templates', joint: '-' },
    { date: 'Sat, Feb 8', yourTasks: 'Case studies #2-3', akashTasks: 'Prospect list (100)', joint: 'Progress review (1 hour)' },
    { date: 'Sun, Feb 9', yourTasks: 'Service brochure', akashTasks: 'LinkedIn templates', joint: 'Plan Week 2 (30 min)' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Quantafile Growth Roadmap | 30-Day Plan</title>
        <meta name="description" content="Strategic action plan for Quantafile" />
      </Head>

      {/* HEADER */}
      <header className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Quantafile</h1>
              <p className="text-sm text-gray-600 mt-1">quantafile.com</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">1-Month Growth Roadmap</p>
              <p className="text-xs text-gray-600 mt-1">Feb 3 - Mar 3, 2026</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* EXECUTIVE SUMMARY */}
        <section className="mb-12">
          <div className="border border-gray-200 bg-gray-50 p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Strategic Action Plan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Founders</p>
                <p className="font-medium text-gray-900">You (Frontend/Backend/UI-UX) + Akash (Technical)</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Timeline</p>
                <p className="font-medium text-gray-900">30 Days | Feb 3 - Mar 3, 2026</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Constraints</p>
                <p className="font-medium text-gray-900">Akash: Full-time job | You: College</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Primary Goal</p>
                <p className="font-medium text-gray-900">Client Acquisition & Revenue</p>
              </div>
            </div>

            <div className="border-t border-gray-300 pt-6 mt-6">
              <h3 className="font-semibold text-gray-900 mb-3">Key Focus Areas</h3>
              <ul className="space-y-2">
                {['Product positioning and messaging refinement', 'Multi-channel lead generation (20+ leads)', 'Content-driven growth (12+ pieces)', 'Direct outreach and sales (10+ conversations)', 'Foundation building for sustainable growth'].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-gray-900 font-medium mr-2">{i+1}.</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* TARGETS & METRICS */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">30-Day Targets & Metrics</h2>

          {/* Revenue */}
          <div className="border border-gray-200 bg-white p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-4">Revenue Target</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border border-gray-200 p-4 text-center">
                <p className="text-sm text-gray-600 mb-1">Minimum</p>
                <p className="text-2xl font-bold text-gray-900">₹50,000</p>
              </div>
              <div className="border border-gray-200 p-4 text-center">
                <p className="text-sm text-gray-600 mb-1">Target</p>
                <p className="text-2xl font-bold text-gray-900">₹1,00,000</p>
              </div>
              <div className="border border-gray-900 bg-gray-900 p-4 text-center">
                <p className="text-sm text-gray-400 mb-1">Stretch Goal</p>
                <p className="text-2xl font-bold text-white">₹1,50,000</p>
              </div>
            </div>
          </div>

          {/* Primary Targets Chart */}
          <div className="border border-gray-200 bg-white p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-6">Primary Targets</h3>
            <div className="space-y-6">
              {primaryTargets.map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-2 flex-wrap gap-2">
                    <span className="text-sm font-medium text-gray-900">{item.metric}</span>
                    <div className="flex gap-4 text-sm">
                      <span className="text-gray-600">Target: {item.target}</span>
                      <span className="text-gray-900 font-medium">Stretch: {item.stretch}</span>
                    </div>
                  </div>
                  <div className="relative h-8 bg-gray-100 border border-gray-200">
                    <div className="absolute top-0 left-0 h-full bg-gray-300 border-r-2 border-gray-900" style={{width: `${(item.target/item.stretch)*100}%`}} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary */}
          <div className="border border-gray-200 bg-white p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Secondary Targets</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {secondaryTargets.map((item, i) => (
                <div key={i} className="border border-gray-200 p-4">
                  <p className="text-sm font-medium text-gray-900 mb-1">{item.activity}</p>
                  <p className="text-sm text-gray-600">{item.target}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WEEKLY BREAKDOWN */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Week-by-Week Breakdown</h2>
          <div className="space-y-6">
            {weeks.map((w) => (
              <div key={w.week} className="border border-gray-200 bg-white">
                <div className="bg-gray-900 text-white p-4">
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <div>
                      <h3 className="text-xl font-bold mb-1">Week {w.week}: {w.theme}</h3>
                      <p className="text-sm text-gray-300">{w.subtitle}</p>
                    </div>
                    <span className="text-sm font-medium bg-white text-gray-900 px-3 py-1">{w.dates}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Key Tasks</h4>
                      <ul className="space-y-2">
                        {w.tasks.map((task, i) => (
                          <li key={i} className="flex items-start text-sm">
                            <span className="text-gray-400 mr-2">•</span>
                            <span className="text-gray-700">{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Week Targets</h4>
                      <ul className="space-y-2">
                        {w.targets.map((t, i) => (
                          <li key={i} className="flex items-start text-sm">
                            <span className="text-gray-900 mr-2">✓</span>
                            <span className="text-gray-700">{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div><span className="text-gray-600">Your Time: </span><span className="font-medium text-gray-900">{w.yourHours}</span></div>
                      <div><span className="text-gray-600">Akash Time: </span><span className="font-medium text-gray-900">{w.akashHours}</span></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MARKETING STRATEGY */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Marketing Strategy</h2>

          {/* Chart */}
          <div className="border border-gray-200 bg-white p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-6">Effort Distribution</h3>
            <div className="mb-6">
              <div className="flex h-12 border border-gray-200">
                {strategies.map((s, i) => (
                  <div key={i} className={`flex items-center justify-center text-xs font-medium ${i%2===0 ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-900'} border-r border-gray-200 last:border-r-0`} style={{width: `${s.effort}%`}}>
                    {s.effort}%
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-4">
                {strategies.map((s, i) => (
                  <div key={i} className="flex items-center">
                    <div className={`w-3 h-3 mr-2 ${i%2===0 ? 'bg-gray-900' : 'bg-gray-200'} border border-gray-300`} />
                    <span className="text-xs text-gray-700">{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {strategies.map((s, i) => (
              <div key={i} className="border border-gray-200 bg-white p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-semibold text-gray-900">{s.name}</h3>
                  <span className="text-sm font-medium text-gray-600">{s.effort}%</span>
                </div>
                <div className="mb-4">
                  <p className="text-xs text-gray-600 mb-2">Activities:</p>
                  <ul className="space-y-1">
                    {s.activities.map((a, j) => (<li key={j} className="text-xs text-gray-700">• {a}</li>))}
                  </ul>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <p className="text-xs text-gray-600 mb-1">Expected Impact:</p>
                  <p className="text-xs font-medium text-gray-900">{s.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CALENDAR */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Detailed Calendar - Week 1</h2>
          <div className="border border-gray-200 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-900">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase">Your Tasks</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase">Akash Tasks</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase">Joint Tasks</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {calendar.map((d, i) => (
                    <tr key={i} className={i%2===0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{d.date}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{d.yourTasks}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{d.akashTasks}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{d.joint}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
              <p className="text-xs text-gray-600">* Full 30-day calendar in documentation. Week 1 shown as reference.</p>
            </div>
          </div>
        </section>

        {/* METRICS DASHBOARD */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Metrics Dashboard</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {title: 'Lead Metrics', items: [
                {name: 'New leads generated', target: 'Track weekly'},
                {name: 'Lead source breakdown', target: 'Analyze channels'},
                {name: 'Qualification rate', target: '40%+'},
                {name: 'Cost per lead', target: 'If spending'}
              ]},
              {title: 'Engagement Metrics', items: [
                {name: 'Email open rate', target: '25-30%'},
                {name: 'Email response rate', target: '10-15%'},
                {name: 'LinkedIn acceptance', target: '35-40%'},
                {name: 'Content engagement', target: 'Likes, shares'}
              ]},
              {title: 'Conversion Metrics', items: [
                {name: 'Discovery calls scheduled', target: '10+'},
                {name: 'Proposals sent', target: '5+'},
                {name: 'Proposal win rate', target: '30-40%'},
                {name: 'Average deal size', target: '₹25K-50K'}
              ]}
            ].map((section, i) => (
              <div key={i} className="border border-gray-200 bg-white p-6">
                <h3 className="font-semibold text-gray-900 mb-4">{section.title}</h3>
                <div className="space-y-3">
                  {section.items.map((item, j) => (
                    <div key={j} className="border-b border-gray-100 pb-2 last:border-b-0">
                      <p className="text-sm font-medium text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-600 mt-1">{item.target}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Success Indicators */}
          <div className="mt-6 border border-gray-900 bg-gray-900 p-6">
            <h3 className="font-semibold text-white mb-4">Success Indicators by Week</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {week: 'Week 1', text: 'Infrastructure ready, First content published'},
                {week: 'Week 2', text: '50+ outreach messages, 3+ calls scheduled'},
                {week: 'Week 3', text: '3+ proposals sent, Partnership conversations'},
                {week: 'Week 4', text: '1-2 clients closed, Processes documented'}
              ].map((w, i) => (
                <div key={i}>
                  <p className="text-xs text-gray-400 mb-1">{w.week}</p>
                  <p className="text-sm text-white">{w.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RESOURCE ALLOCATION */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Resource Allocation</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {[
              {title: 'Your Weekly Schedule (15-20 hours)', items: [
                ['Content Creation', '5-6 hours'],
                ['Direct Outreach', '4-5 hours'],
                ['Sales Calls/Meetings', '3-4 hours'],
                ['Website/Design Work', '3-4 hours'],
                ['Strategy/Planning', '2 hours']
              ], daily: '2-3 hours/day (around college)', weekend: '5-6 hours'},
              {title: 'Akash Weekly Schedule (12-15 hours)', items: [
                ['Technical Content', '4-5 hours'],
                ['Technical Proposals/Scoping', '3-4 hours'],
                ['Direct Outreach', '2-3 hours'],
                ['Product Development', '2-3 hours'],
                ['Strategy/Planning', '1-2 hours']
              ], daily: '1.5-2 hours/day (after work)', weekend: '5-6 hours'}
            ].map((schedule, i) => (
              <div key={i} className="border border-gray-200 bg-white p-6">
                <h3 className="font-semibold text-gray-900 mb-4">{schedule.title}</h3>
                <div className="space-y-3">
                  {schedule.items.map((item, j) => (
                    <div key={j} className="flex justify-between items-center pb-2 border-b border-gray-100 last:border-b-0">
                      <span className="text-sm text-gray-700">{item[0]}</span>
                      <span className="text-sm font-medium text-gray-900">{item[1]}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-600 mb-2">Daily Commitment:</p>
                  <p className="text-sm font-medium text-gray-900">{schedule.daily}</p>
                  <p className="text-sm font-medium text-gray-900 mt-1">Weekends: {schedule.weekend}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Budget */}
          <div className="border border-gray-200 bg-white p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Budget Allocation (₹5,000 - ₹10,000)</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                ['LinkedIn Premium', '₹2,000'],
                ['Email Tool', '₹1,500'],
                ['Design Tool', '₹500'],
                ['Hosting', '₹1,000'],
                ['Paid Ads', '₹3-5K'],
                ['Misc Tools', '₹1,000']
              ].map((item, i) => (
                <div key={i} className="border border-gray-200 p-4 text-center">
                  <p className="text-xs text-gray-600 mb-1">{item[0]}</p>
                  <p className="text-lg font-bold text-gray-900">{item[1]}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-600">ROI Target: <span className="font-medium text-gray-900">5-10x return (₹25,000 - ₹100,000 revenue)</span></p>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 bg-gray-50 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Success Mantras</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                {['Done is better than perfect', 'Focus on conversations, not conversions', 'Every no brings you closer to yes', 'Document everything', 'Celebrate small wins'].map((m, i) => (
                  <li key={i}>• {m}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Communication Protocol</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Daily: End-of-day Slack update (5 min)</li>
                <li>• 3x/week: Evening sync (30 min)</li>
                <li>• Weekly: Strategy session (1-2 hours)</li>
                <li>• Tools: Slack, Notion, Calendly, CRM</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Decision Framework</h4>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Say YES to:</p>
                  <p className="text-sm text-gray-700">Aligned ICP, Quality clients, Current capabilities</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Say NO to:</p>
                  <p className="text-sm text-gray-700">Below market rate, Scope creep, Unrealistic timelines</p>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-6 text-center">
            <p className="text-sm text-gray-600">Quantafile 1-Month Growth Roadmap | February 3 - March 3, 2026</p>
            <p className="text-xs text-gray-500 mt-2">Strategic action plan for client acquisition and market expansion</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
import { Bell, ChevronDown, CircleHelp, Command, Inbox, Layers3, Plus, Search, Settings2, Sparkles } from 'lucide-react'

const tasks = [
  { title: 'Review landing page copy', tag: 'Content', color: 'mint', person: 'AM', due: 'Today' },
  { title: 'Finalize onboarding flow', tag: 'Product', color: 'blue', person: 'JK', due: 'Today' },
  { title: 'Prepare launch campaign', tag: 'Marketing', color: 'pink', person: 'SL', due: 'Tomorrow' },
]

export default function DashboardPreview({ large = false }) {
  return (
    <div className={`dashboard ${large ? 'dashboard-large' : ''}`} aria-label="NOVA project dashboard preview">
      <aside className="dash-sidebar">
        <div className="dash-workspace">
          <span className="workspace-icon">S</span>
          <span>Studio North<small>Free plan</small></span>
          <ChevronDown size={13} />
        </div>
        <div className="dash-search"><Search size={13} /><span>Search anything</span><kbd>⌘ K</kbd></div>
        <div className="side-label">WORKSPACE</div>
        <div className="side-item active"><Layers3 size={14} /> Projects <span className="side-count">4</span></div>
        <div className="side-item"><Inbox size={14} /> My tasks <span className="side-dot" /></div>
        <div className="side-item"><Bell size={14} /> Inbox</div>
        <div className="side-label side-label-spaced">YOUR PROJECTS <Plus size={12} /></div>
        <div className="side-item project-item"><span className="project-bullet purple" /> Website redesign</div>
        <div className="side-item project-item"><span className="project-bullet orange" /> Mobile app v2</div>
        <div className="side-item project-item"><span className="project-bullet green" /> Brand refresh</div>
        <div className="sidebar-bottom"><span className="avatar avatar-small">AM</span><span>Alex Morgan<small>Personal settings</small></span><Settings2 size={14} /></div>
      </aside>
      <section className="dash-main">
        <div className="dash-topbar">
          <div className="crumb">Projects <span>/</span> <b>Website redesign</b></div>
          <div className="dash-top-actions"><CircleHelp size={15} /><Bell size={15} /><span className="avatar avatar-small">AM</span></div>
        </div>
        <div className="dash-content">
          <div className="dash-heading-row">
            <div><div className="eyebrow-dash"><span className="project-bullet purple" /> DESIGN TEAM</div><h3>Website redesign</h3><p>Everything you need for a delightful new home.</p></div>
            <button className="dash-share"><Plus size={13} /> Invite</button>
          </div>
          <div className="dash-tabs"><span className="selected">Overview</span><span>Board</span><span>List</span><span>Files</span></div>
          <div className="dash-stats">
            <div className="stat-box"><span>Progress</span><b>68%</b><div className="progress-track"><i style={{ width: '68%' }} /></div><small>On track</small></div>
            <div className="stat-box"><span>Tasks completed</span><b>24 <small>/ 36</small></b><small className="stat-up">↑ 12% this week</small></div>
            <div className="stat-box stat-people"><span>Team members</span><div className="avatar-stack"><span className="avatar peach">AM</span><span className="avatar lilac">JK</span><span className="avatar mint">SL</span><span className="avatar more">+2</span></div><small>5 collaborators</small></div>
          </div>
          <div className="dash-lower">
            <div className="task-panel">
              <div className="panel-title"><b>Priority tasks</b><a href="#features">View all</a></div>
              {tasks.map((task) => (
                <div className="task-row" key={task.title}>
                  <span className="task-check" />
                  <span className="task-name">{task.title}<small className={`task-tag ${task.color}`}>{task.tag}</small></span>
                  <span className={`avatar task-avatar ${task.person === 'JK' ? 'lilac' : task.person === 'SL' ? 'mint' : 'peach'}`}>{task.person}</span>
                  <span className="task-due">{task.due}</span>
                </div>
              ))}
            </div>
            <div className="activity-panel">
              <div className="panel-title"><b>Activity</b><span className="live-dot" /></div>
              <div className="activity-chart"><div className="chart-grid"><i /><i /><i /><i /></div><svg viewBox="0 0 220 72" role="img" aria-label="Activity trend rising over the last week"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#9b7aff" stopOpacity=".28" /><stop offset="100%" stopColor="#9b7aff" stopOpacity="0" /></linearGradient></defs><path d="M0 61 C18 55 18 42 39 47 S66 61 85 39 S112 47 130 27 S156 40 174 19 S201 23 220 5 V72 H0Z" fill="url(#chartFill)" /><path d="M0 61 C18 55 18 42 39 47 S66 61 85 39 S112 47 130 27 S156 40 174 19 S201 23 220 5" fill="none" stroke="#a58aff" strokeWidth="2" /></svg></div>
              <div className="chart-labels"><span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span></div>
              <div className="activity-summary"><span><i className="legend-dot" /> Completed</span><b>+28%</b></div>
            </div>
          </div>
          <div className="dash-bottom-note"><Sparkles size={13} /> Your team is having a great week. Keep it up!</div>
        </div>
      </section>
    </div>
  )
}

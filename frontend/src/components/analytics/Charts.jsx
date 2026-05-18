import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts'
import Card, { CardHeader, CardBody } from '../ui/Card'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-zinc-200 bg-white px-3 py-2 shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
      <p className="text-xs font-medium text-zinc-500">{label}</p>
      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        {payload[0].value} tasks
      </p>
    </div>
  )
}

export const WeeklyChart = ({ data }) => (
  <Card>
    <CardHeader title="Weekly Productivity" subtitle="Tasks completed per day" />
    <CardBody>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#a1a1aa' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#a1a1aa' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(139, 92, 246, 0.08)' }} />
            <Bar dataKey="completed" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </CardBody>
  </Card>
)

export const PriorityChart = ({ data }) => (
  <Card>
    <CardHeader title="Priority Breakdown" subtitle="Pending tasks by priority" />
    <CardBody>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-4">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2 text-xs">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.fill }} />
            <span className="text-zinc-600 dark:text-zinc-400">{d.name}: {d.value}</span>
          </div>
        ))}
      </div>
    </CardBody>
  </Card>
)

export const CategoryChart = ({ data }) => (
  <Card>
    <CardHeader title="Category Distribution" subtitle="All tasks by category" />
    <CardBody>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorCat" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#a1a1aa' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#a1a1aa' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="value" stroke="#8b5cf6" fill="url(#colorCat)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </CardBody>
  </Card>
)

export const CompletionOverview = ({ completed, pending }) => {
  const data = [
    { name: 'Completed', value: completed, fill: '#8b5cf6' },
    { name: 'Pending', value: pending, fill: '#e4e4e7' },
  ]
  return (
    <Card>
      <CardHeader title="Task Overview" subtitle="Completion status" />
      <CardBody className="flex items-center gap-6">
        <div className="h-40 w-40 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={45} outerRadius={65} dataKey="value">
                {data.map((e, i) => (
                  <Cell key={i} fill={e.fill} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-3">
          <div>
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{completed}</p>
            <p className="text-xs text-zinc-500">Completed</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{pending}</p>
            <p className="text-xs text-zinc-500">Pending</p>
          </div>
        </div>
      </CardBody>
    </Card>
  )
}

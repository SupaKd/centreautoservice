import { Users, Car, Award, Clock } from 'lucide-react';

const STATS = [
  {
    id: 1,
    icon: Users,
    value: '2000+',
    label: 'Clients satisfaits'
  },
  {
    id: 2,
    icon: Car,
    value: '5000+',
    label: 'Véhicules réparés'
  },
  {
    id: 3,
    icon: Award,
    value: '20 ans',
    label: 'D\'expérience'
  },
  {
    id: 4,
    icon: Clock,
    value: '24h',
    label: 'Délai moyen'
  }
];

export default function Stats() {
  return (
    <section className="stats">
      <div className="stats-background">
        
        <div className="stats-overlay"></div>
      </div>

      <div className="container">
        <div className="stats-grid">
          {STATS.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <div className="stat-card">
      <div className="stat-icon">
        <Icon size={32} />
      </div>
      <div className="stat-value">{stat.value}</div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
}
import { ArrowUpRight, ArrowDownRight } from '@phosphor-icons/react';

const StatCard = ({ title, amount, change, trend, icon: Icon, color }) => {
    const isPositive = trend === 'up';

    return (
        <div className="card stat-card glass-panel" style={{ borderTop: `4px solid ${color}` }}>
            <div className="stat-header">
                <span className="stat-title">{title}</span>
                <div className="stat-icon" style={{ color: color }}>
                    <Icon size={20} weight="fill" />
                </div>
            </div>

            <div>
                <h3 className="stat-amount">{amount}</h3>
                <p className={`stat-change ${isPositive ? 'positive' : 'negative'}`}>
                    {isPositive ? <ArrowUpRight weight="bold" /> : <ArrowDownRight weight="bold" />}
                    {change}
                </p>
            </div>
        </div>
    );
};

export default StatCard;

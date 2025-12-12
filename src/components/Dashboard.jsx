import StatCard from './dashboard/StatCard';
import TransactionList from './dashboard/TransactionList';
import AnalyticsChart from './dashboard/AnalyticsChart';
import { TrendUp, TrendDown, Wallet, CreditCard } from '@phosphor-icons/react';

const Dashboard = () => {
    return (
        <div className="container">
            <header className="section-header">
                <div>
                    <h2 style={{ fontSize: '24px', fontWeight: 600 }}>Overview</h2>
                    <p className="text-secondary">Welcome back, Alex. Here's your financial summary.</p>
                </div>
                <button className="card" style={{ padding: '8px 16px', background: 'var(--primary-blue)', color: 'white' }}>
                    + Add Expense
                </button>
            </header>

            <div className="dashboard-grid">
                {/* Stat Cards */}
                <StatCard
                    title="Total Balance"
                    amount="$12,450.00"
                    change="+12% vs last month"
                    trend="up"
                    icon={Wallet}
                    color="var(--primary-blue)"
                />
                <StatCard
                    title="Total Income"
                    amount="$4,200.00"
                    change="+5% vs last month"
                    trend="up"
                    icon={TrendUp}
                    color="var(--color-success)"
                />
                <StatCard
                    title="Total Expense"
                    amount="$1,250.00"
                    change="-2% vs last month"
                    trend="down"
                    icon={TrendDown}
                    color="var(--color-error)"
                />

                {/* Analytics Chart */}
                <div className="card analytics-section">
                    <div className="section-header">
                        <h3>Spending Analytics</h3>
                        <select style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'white', padding: '4px 8px', borderRadius: '4px' }}>
                            <option>This Month</option>
                            <option>Last Month</option>
                        </select>
                    </div>
                    <AnalyticsChart />
                </div>

                {/* Recent Transactions */}
                <div className="card transactions-section">
                    <div className="section-header">
                        <h3>Recent Transactions</h3>
                        <button className="text-primary" style={{ fontSize: '14px' }}>See All</button>
                    </div>
                    <TransactionList />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

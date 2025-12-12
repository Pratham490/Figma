import { House, Wallet, ChartPie, Gear, SignOut } from '@phosphor-icons/react';
import '../styles/components.css'; // Will create this

const Sidebar = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'dashboard', icon: House, label: 'Dashboard' },
        { id: 'expenses', icon: Wallet, label: 'Expenses' },
        { id: 'analytics', icon: ChartPie, label: 'Analytics' },
        { id: 'settings', icon: Gear, label: 'Settings' },
    ];

    return (
        <aside className="sidebar">
            <div className="logo-container">
                <div className="logo-icon"></div>
                <h1 className="logo-text">FinanceFlow</h1>
            </div>

            <nav className="nav-menu">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(item.id)}
                    >
                        <item.icon size={24} weight={activeTab === item.id ? 'fill' : 'regular'} />
                        <span className="nav-label">{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="user-profile">
                <div className="avatar">JD</div>
                <div className="user-info">
                    <p className="user-name">John Doe</p>
                    <p className="user-email">john@example.com</p>
                </div>
                <button className="logout-btn">
                    <SignOut size={20} />
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;

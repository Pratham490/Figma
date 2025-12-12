const AnalyticsChart = () => {
    // Since we are using Vanilla CSS primarily and no charting lib is installed, we mimic a bar chart with CSS
    // In a real app we'd use Recharts or Chart.js
    const data = [40, 70, 45, 90, 60, 80, 50];
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', paddingBottom: '24px' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '12px' }}>
                {data.map((h, i) => (
                    <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                        <div
                            style={{
                                width: '100%',
                                height: `${h}%`,
                                background: i === 3 ? 'var(--primary-blue)' : 'rgba(45, 98, 237, 0.2)', // Highlight Thursday
                                borderRadius: '4px',
                                transition: 'height 0.5s ease',
                                minHeight: '4px'
                            }}
                        />
                    </div>
                ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                {days.map(d => (
                    <span key={d} style={{ flex: 1, textAlign: 'center', fontSize: '12px', color: 'var(--text-secondary)' }}>
                        {d}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default AnalyticsChart;

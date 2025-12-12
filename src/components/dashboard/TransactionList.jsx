import { Basket, Car, Monitor, Pizza } from '@phosphor-icons/react';

const TransactionList = () => {
    const transactions = [
        { id: 1, title: 'Netflix Subscription', category: 'Entertainment', amount: '-$15.00', date: 'Sep 12', icon: Monitor, type: 'expense' },
        { id: 2, title: 'Grocery Store', category: 'Food', amount: '-$85.50', date: 'Sep 11', icon: Basket, type: 'expense' },
        { id: 3, title: 'Freelance Project', category: 'Income', amount: '+$500.00', date: 'Sep 10', icon: Pizza, type: 'income' }, // Pizza as generic icon placeholder
        { id: 4, title: 'Uber Ride', category: 'Transport', amount: '-$24.00', date: 'Sep 09', icon: Car, type: 'expense' },
    ];

    return (
        <div className="transaction-list">
            {transactions.map((tx) => (
                <div key={tx.id} className="transaction-item">
                    <div className="flex-center" style={{ justifyContent: 'flex-start' }}>
                        <div className="trans-icon">
                            <tx.icon size={20} color="var(--primary-blue)" />
                        </div>
                        <div>
                            <p className="trans-title">{tx.title}</p>
                            <p className="trans-date">{tx.category} • {tx.date}</p>
                        </div>
                    </div>
                    <span className={`trans-amount ${tx.type === 'income' ? 'text-success' : ''}`}>
                        {tx.amount}
                    </span>
                </div>
            ))}
        </div>
    );
};

export default TransactionList;

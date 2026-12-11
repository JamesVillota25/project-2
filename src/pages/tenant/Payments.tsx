import { CheckCircle2, Clock3, CreditCard } from 'lucide-react'

const payments = [
  { month: 'December 2026', amount: '₱8,500', due: 'Dec 15, 2026', status: 'Due' },
  { month: 'November 2026', amount: '₱8,500', due: 'Nov 15, 2026', status: 'Paid' },
  { month: 'October 2026', amount: '₱8,500', due: 'Oct 15, 2026', status: 'Paid' },
]

export function TenantPayments() {
  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Payment history</span>
          <h1>Payments</h1>
          <p>Review upcoming rent and your payment records.</p>
        </div>
        <button className="portal-primary-button" type="button">
          <CreditCard size={16} /> Pay rent
        </button>
      </div>

      <section className="portal-panel">
        <div className="portal-table-wrap">
          <table className="portal-table">
            <thead><tr><th>Billing period</th><th>Amount</th><th>Due date</th><th>Status</th></tr></thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.month}>
                  <td><strong>{payment.month}</strong></td>
                  <td>{payment.amount}</td>
                  <td>{payment.due}</td>
                  <td>
                    <span className={`portal-status portal-status-${payment.status.toLowerCase()}`}>
                      {payment.status === 'Paid' ? <CheckCircle2 size={14} /> : <Clock3 size={14} />}
                      {payment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

import { useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Clock3, CreditCard } from 'lucide-react'
import { Modal } from '../../components/Modal'
import { useAuth } from '../../context/auth-context'
import { markPaid, peso, prettyDate, resolveTenant, useStore, type Payment } from '../../data/store'

export function TenantPayments() {
  const { user } = useAuth()
  const { tenants, payments } = useStore()
  const tenant = resolveTenant(user, tenants)
  const mine = payments.filter((payment) => payment.tenantId === tenant?.id)
  const due = mine.filter((payment) => payment.status !== 'Paid')
  const balance = due.reduce((sum, payment) => sum + payment.amount, 0)
  const [paying, setPaying] = useState<Payment | null>(null)

  function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!paying) return
    const fd = new FormData(event.currentTarget)
    markPaid(paying.id, String(fd.get('method')))
    setPaying(null)
  }

  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Payment history</span>
          <h1>Payments</h1>
          <p>Review upcoming rent and your payment records.</p>
        </div>
        {due.length > 0 && (
          <button className="portal-primary-button" type="button" onClick={() => setPaying(due[0])}>
            <CreditCard size={16} /> Pay rent
          </button>
        )}
      </div>

      <section className="portal-panel">
        <div className="portal-panel-heading">
          <div><h2>Outstanding balance</h2><p>{due.length} unpaid billing(s) on your account.</p></div>
          <strong className={balance > 0 ? 'portal-balance-due portal-balance-lg' : 'portal-balance portal-balance-lg'}>{peso(balance)}</strong>
        </div>
        <div className="portal-table-wrap">
          <table className="portal-table">
            <thead><tr><th>Billing period</th><th>Amount</th><th>Due / settled</th><th>Method</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {mine.map((payment) => (
                <tr key={payment.id}>
                  <td><strong>{payment.period}</strong></td>
                  <td>{peso(payment.amount)}</td>
                  <td>{payment.paidDate ? prettyDate(payment.paidDate) : prettyDate(payment.dueDate)}</td>
                  <td>{payment.method ?? '—'}</td>
                  <td>
                    <span className={`portal-status portal-status-${payment.status === 'Paid' ? 'paid' : payment.status === 'Overdue' ? 'overdue' : 'available'}`}>
                      {payment.status === 'Paid' ? <CheckCircle2 size={14} /> : payment.status === 'Overdue' ? <AlertCircle size={14} /> : <Clock3 size={14} />}
                      {payment.status}
                    </span>
                  </td>
                  <td>
                    {payment.status !== 'Paid' && (
                      <button type="button" className="portal-inline-action portal-inline-primary" onClick={() => setPaying(payment)}>Settle</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {mine.length === 0 && <p className="portal-empty">No billing records yet.</p>}
      </section>

      <Modal open={!!paying} onClose={() => setPaying(null)} title="Pay rent" description={paying ? `${paying.period} · Room ${paying.roomNumber}` : ''}>
        <form className="modal-body" onSubmit={confirm}>
          <div className="portal-amount-box">
            <span>Amount due</span>
            <strong>{peso(paying?.amount ?? 0)}</strong>
            <small>Due {prettyDate(paying?.dueDate ?? null)}</small>
          </div>
          <label className="modal-field">
            <span>Payment method</span>
            <select name="method" defaultValue="GCash" required>
              <option>GCash</option><option>Maya</option><option>Cash</option><option>Bank transfer</option>
            </select>
          </label>
          <label className="modal-field"><span>Reference number (optional)</span><input name="ref" placeholder="e.g. GCash ref no." /></label>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setPaying(null)}>Cancel</button>
            <button type="submit" className="btn-primary">Confirm payment</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

// Pricing table, from kindofui: https://kindofui.suryapratik.dev/patterns/pricing
// SPDX-License-Identifier: MIT-0
'use client';
import { useId, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import './pricing.css';

export type Billing = 'monthly' | 'yearly';

export type Plan = {
  id: string;
  name: ReactNode;
  /** The price with each way to pay, ready to read, for example "₹499". */
  price: Record<Billing, string>;
  /** The small line under the price. Say here what a year costs. */
  note: Record<Billing, string>;
  text?: ReactNode;
  /** The words on the button. */
  action: ReactNode;
  /** A plan with a badge stands out, for example "Most popular". */
  badge?: ReactNode;
};

export type PricingTableProps = Omit<ComponentProps<'div'>, 'children'> & {
  plans: readonly Plan[];
  onChoose: (plan: Plan, billing: Billing) => void;
  /** Leave it out, and the component keeps the choice. */
  billing?: Billing;
  defaultBilling?: Billing;
  onBillingChange?: (billing: Billing) => void;
  monthlyLabel?: ReactNode;
  yearlyLabel?: ReactNode;
  billingLabel?: string;
};

export function PricingTable({ plans, onChoose, billing, defaultBilling = 'monthly', onBillingChange, monthlyLabel = 'Monthly', yearlyLabel = 'Yearly', billingLabel = 'Billing', className = '', ...rest }: PricingTableProps) {
  const id = useId();
  const [own, setOwn] = useState(defaultBilling);
  const now = billing ?? own;

  const set = (next: Billing) => {
    if (next === now) return;
    if (billing === undefined) setOwn(next);
    onBillingChange?.(next);
  };

  return (
    <div {...rest} className={`kui-pricing ${className}`.trim()}>
      <div className="bill" role="group" aria-label={billingLabel}>
        {(['monthly', 'yearly'] as const).map(b => (
          <button key={b} type="button" className={b === now ? 'on' : undefined} aria-pressed={b === now} onClick={() => set(b)}>{b === 'monthly' ? monthlyLabel : yearlyLabel}</button>
        ))}
      </div>
      <div className="tiers">
        {plans.map((p, i) => (
          <div key={p.id} className={p.badge ? 'tr pop' : 'tr'}>
            {p.badge && <em className="bd">{p.badge}</em>}
            <b id={`${id}-n${i}`}>{p.name}</b><strong>{p.price[now]}</strong><small>{p.note[now]}</small>{p.text && <span>{p.text}</span>}
            {/* The name of the button has the name of the plan too: "Upgrade Pro". */}
            <button type="button" id={`${id}-b${i}`} aria-labelledby={`${id}-b${i} ${id}-n${i}`} onClick={() => onChoose(p, now)}>{p.action}</button>
          </div>
        ))}
      </div>
    </div>
  );
}

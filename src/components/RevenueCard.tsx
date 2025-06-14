
import React from 'react';

interface RevenueCardProps {
  title: string;
  amount: string;
  subtitle?: string;
}

export function RevenueCard({ title, amount, subtitle }: RevenueCardProps) {
  return (
    <div className="dashboard-card animate-fade-in">
      <h3 className="font-medium text-foreground mb-3">{title}</h3>
      <div className="space-y-1">
        <p className="revenue-amount text-foreground">{amount}</p>
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

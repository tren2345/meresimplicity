'use client'

import { useCheckup } from '../checkup-context'
import { FormSelect, FormInput, FormMultiSelect } from './shared-inputs'
import { salesSchema } from '@/lib/validations/checkup'
import { useState } from 'react'
import { ZodError } from 'zod'

export function StepSales() {
  const { data, updateData } = useCheckup()
  const sales = data.sales
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    try {
      salesSchema.parse(sales)
      setErrors({})
      return true
    } catch (e) {
      if (e instanceof ZodError) {
        const newErrors: Record<string, string> = {}
        e.issues.forEach(err => {
          if (err.path[0]) newErrors[err.path[0].toString()] = err.message
        })
        setErrors(newErrors)
      }
      return false
    }
  }

  const channelOptions = [
    { value: 'Word of Mouth/Referrals', label: 'Word of Mouth/Referrals' },
    { value: 'Walk-ins/Storefront', label: 'Walk-ins/Storefront' },
    { value: 'Social Media', label: 'Social Media' },
    { value: 'Website/SEO', label: 'Website/SEO' },
    { value: 'Cold Calling/Emailing', label: 'Cold Calling/Emailing' },
    { value: 'Paid Advertising', label: 'Paid Advertising' },
    { value: 'Networking Events', label: 'Networking Events' }
  ]

  const challengeOptions = [
    { value: 'Not enough leads', label: 'Not enough leads' },
    { value: 'Low quality leads', label: 'Low quality leads' },
    { value: 'Low conversion rate', label: 'Low conversion rate' },
    { value: 'Sales cycle takes too long', label: 'Sales cycle takes too long' },
    { value: 'No clear sales process', label: 'No clear sales process' },
    { value: 'Competitors underpricing', label: 'Competitors underpricing' },
    { value: 'Customer retention/churn', label: 'Customer retention/churn' }
  ]

  return (
    <div className="space-y-6 max-w-2xl mx-auto" onBlur={validate}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Sales Performance</h2>
        <p className="text-gray-600">Let's understand your current sales metrics and challenges.</p>
      </div>

      <div className="space-y-4">
        <FormSelect
          label="Average Monthly Revenue"
          required
          value={sales.monthlyRevenue}
          onChange={(e) => updateData('sales', { monthlyRevenue: e.target.value })}
          error={errors.monthlyRevenue}
          options={[
            { value: 'Under R10,000', label: 'Under R10,000' },
            { value: 'R10,000 - R50,000', label: 'R10,000 - R50,000' },
            { value: 'R50,000 - R100,000', label: 'R50,000 - R100,000' },
            { value: 'R100,000 - R500,000', label: 'R100,000 - R500,000' },
            { value: 'R500,000 - R1,000,000', label: 'R500,000 - R1,000,000' },
            { value: 'Over R1,000,000', label: 'Over R1,000,000' },
            { value: 'Prefer not to say', label: 'Prefer not to say' }
          ]}
          delay={0.1}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <FormInput
            label="Monthly Leads"
            type="number"
            min="0"
            value={sales.monthlyLeads || ''}
            onChange={(e) => updateData('sales', { monthlyLeads: parseInt(e.target.value) || 0 })}
            error={errors.monthlyLeads}
            placeholder="0"
            delay={0.15}
          />
          <FormInput
            label="Conversion Rate (%)"
            type="number"
            min="0"
            max="100"
            value={sales.conversionRate || ''}
            onChange={(e) => updateData('sales', { conversionRate: parseInt(e.target.value) || 0 })}
            error={errors.conversionRate}
            placeholder="0"
            delay={0.2}
          />
          <FormInput
            label="Avg Customer Value (R)"
            type="number"
            min="0"
            value={sales.averageCustomerValue || ''}
            onChange={(e) => updateData('sales', { averageCustomerValue: parseInt(e.target.value) || 0 })}
            error={errors.averageCustomerValue}
            placeholder="0"
            delay={0.25}
          />
        </div>

        <div className="pt-4 border-t border-gray-100">
          <FormMultiSelect
            label="Main Sales Channels (Select up to 3)"
            required
            options={channelOptions}
            selected={sales.mainSalesChannel}
            onChange={(selected) => updateData('sales', { mainSalesChannel: selected.slice(0, 3) })}
            error={errors.mainSalesChannel}
            delay={0.3}
          />
        </div>

        <div className="pt-4 border-t border-gray-100">
          <FormSelect
            label="Biggest Sales Challenge"
            required
            value={sales.biggestSalesChallenge}
            onChange={(e) => updateData('sales', { biggestSalesChallenge: e.target.value })}
            error={errors.biggestSalesChallenge}
            options={challengeOptions}
            delay={0.35}
          />
        </div>
      </div>
    </div>
  )
}

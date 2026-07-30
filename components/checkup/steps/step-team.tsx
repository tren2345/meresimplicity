'use client'

import { useCheckup } from '../checkup-context'
import { FormSelect, FormInput } from './shared-inputs'
import { teamSchema } from '@/lib/validations/checkup'
import { useState } from 'react'
import { ZodError } from 'zod'

export function StepTeam() {
  const { data, updateData } = useCheckup()
  const team = data.team
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    try {
      teamSchema.parse(team)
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

  return (
    <div className="space-y-6 max-w-2xl mx-auto" onBlur={validate}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Team & Scale</h2>
        <p className="text-gray-600">Give us an idea of your current capacity and operations.</p>
      </div>

      <div className="space-y-4">
        <FormSelect
          label="Number of Employees"
          required
          value={team.employees}
          onChange={(e) => updateData('team', { employees: e.target.value })}
          error={errors.employees}
          options={[
            { value: 'Just me', label: 'Just me (Solopreneur)' },
            { value: '2-5', label: '2-5 Employees' },
            { value: '6-20', label: '6-20 Employees' },
            { value: '21-50', label: '21-50 Employees' },
            { value: '50+', label: '50+ Employees' }
          ]}
          delay={0.1}
        />

        <FormSelect
          label="Work Model"
          required
          value={team.workModel}
          onChange={(e) => updateData('team', { workModel: e.target.value })}
          error={errors.workModel}
          options={[
            { value: 'Fully Remote', label: 'Fully Remote' },
            { value: 'Office/On-site', label: 'Office / On-site' },
            { value: 'Hybrid', label: 'Hybrid' },
            { value: 'Field Services', label: 'Field Services / Mobile' }
          ]}
          delay={0.15}
        />

        <FormSelect
          label="Number of Branches/Locations"
          required
          value={team.branches}
          onChange={(e) => updateData('team', { branches: e.target.value })}
          error={errors.branches}
          options={[
            { value: '1', label: '1 Location' },
            { value: '2-3', label: '2-3 Locations' },
            { value: '4+', label: '4+ Locations' },
            { value: 'Online Only', label: 'Online Only (No Physical Branch)' }
          ]}
          delay={0.2}
        />

        <FormInput
          label="Number of Computers in use"
          type="number"
          min="0"
          value={team.computers || ''}
          onChange={(e) => updateData('team', { computers: parseInt(e.target.value) || 0 })}
          error={errors.computers}
          placeholder="0"
          delay={0.25}
        />

        <FormInput
          label="Internet Service Provider (Optional)"
          value={team.internetProvider}
          onChange={(e) => updateData('team', { internetProvider: e.target.value })}
          error={errors.internetProvider}
          placeholder="e.g. Afrihost, Vumatel..."
          delay={0.3}
        />

        <FormInput
          label="Average Monthly Customers/Clients"
          type="number"
          min="0"
          value={team.monthlyCustomers || ''}
          onChange={(e) => updateData('team', { monthlyCustomers: parseInt(e.target.value) || 0 })}
          error={errors.monthlyCustomers}
          placeholder="0"
          delay={0.35}
        />
      </div>
    </div>
  )
}

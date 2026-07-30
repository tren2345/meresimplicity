'use client'

import { useCheckup } from '../checkup-context'
import { FormMultiSelect } from './shared-inputs'
import { businessGoalsSchema } from '@/lib/validations/checkup'
import { useState } from 'react'
import { ZodError } from 'zod'

export function StepGoals() {
  const { data, updateData } = useCheckup()
  const goals = data.businessGoals
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    try {
      businessGoalsSchema.parse(goals)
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

  const goalOptions = [
    { value: 'Increase Revenue', label: 'Increase Revenue' },
    { value: 'Get More Leads', label: 'Get More Leads' },
    { value: 'Improve Conversion Rates', label: 'Improve Conversion Rates' },
    { value: 'Expand to New Markets', label: 'Expand to New Markets' },
    { value: 'Launch New Product/Service', label: 'Launch New Product/Service' },
    { value: 'Automate Manual Tasks', label: 'Automate Manual Tasks' },
    { value: 'Improve Customer Experience', label: 'Improve Customer Experience' },
    { value: 'Build Brand Awareness', label: 'Build Brand Awareness' },
    { value: 'Reduce Operational Costs', label: 'Reduce Operational Costs' },
    { value: 'Hire More Staff', label: 'Hire More Staff' },
    { value: 'Improve Team Productivity', label: 'Improve Team Productivity' },
    { value: 'Upgrade Technology', label: 'Upgrade Technology' },
    { value: 'Implement AI Solutions', label: 'Implement AI Solutions' },
    { value: 'Better Data Analytics', label: 'Better Data Analytics' },
    { value: 'Prepare for Investment/Sale', label: 'Prepare for Investment/Sale' },
    { value: 'Improve Security', label: 'Improve Security' },
    { value: 'Other', label: 'Other' }
  ]

  return (
    <div className="space-y-6 max-w-2xl mx-auto" onBlur={validate}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Business Goals</h2>
        <p className="text-gray-600">What are your top priorities for the next 12 months?</p>
      </div>

      <div className="space-y-4">
        <FormMultiSelect
          label="Select your primary goals (Choose up to 5)"
          required
          options={goalOptions}
          selected={goals.goals}
          onChange={(selected) => updateData('businessGoals', { goals: selected.slice(0, 5) })}
          error={errors.goals}
          delay={0.1}
        />
      </div>
    </div>
  )
}

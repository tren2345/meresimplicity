'use client'

import { useCheckup } from '../checkup-context'
import { FormMultiSelect } from './shared-inputs'
import { painPointsSchema } from '@/lib/validations/checkup'
import { useState } from 'react'
import { ZodError } from 'zod'

export function StepPainPoints() {
  const { data, updateData } = useCheckup()
  const painPoints = data.painPoints
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    try {
      painPointsSchema.parse(painPoints)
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

  const painPointOptions = [
    { value: 'Cash Flow Issues', label: 'Cash Flow Issues' },
    { value: 'Not Enough Time', label: 'Not Enough Time / Overworked' },
    { value: 'Finding/Keeping Good Staff', label: 'Finding/Keeping Good Staff' },
    { value: 'Inconsistent Sales/Leads', label: 'Inconsistent Sales/Leads' },
    { value: 'High Operational Costs', label: 'High Operational Costs' },
    { value: 'Outdated Technology/Systems', label: 'Outdated Technology/Systems' },
    { value: 'Too Many Manual Processes', label: 'Too Many Manual Processes' },
    { value: 'Poor Customer Retention', label: 'Poor Customer Retention' },
    { value: 'Fierce Competition', label: 'Fierce Competition' },
    { value: 'Lack of Clear Strategy', label: 'Lack of Clear Strategy' },
    { value: 'Poor Online Visibility', label: 'Poor Online Visibility' },
    { value: 'Difficulty Managing Data', label: 'Difficulty Managing Data' },
    { value: 'Cybersecurity Concerns', label: 'Cybersecurity Concerns' },
    { value: 'Compliance/Regulatory Issues', label: 'Compliance/Regulatory Issues' },
    { value: 'Supply Chain Problems', label: 'Supply Chain Problems' },
    { value: 'Other', label: 'Other' }
  ]

  return (
    <div className="space-y-6 max-w-2xl mx-auto" onBlur={validate}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Pain Points</h2>
        <p className="text-gray-600">What are the biggest challenges holding your business back right now?</p>
      </div>

      <div className="space-y-4">
        <FormMultiSelect
          label="Select your main pain points (Choose up to 5)"
          required
          options={painPointOptions}
          selected={painPoints.painPoints}
          onChange={(selected) => updateData('painPoints', { painPoints: selected.slice(0, 5) })}
          error={errors.painPoints}
          delay={0.1}
        />
      </div>
    </div>
  )
}

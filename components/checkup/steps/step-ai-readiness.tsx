'use client'

import { useCheckup } from '../checkup-context'
import { FormSwitch, FormMultiSelect } from './shared-inputs'
import { aiReadinessSchema } from '@/lib/validations/checkup'
import { useState } from 'react'
import { ZodError } from 'zod'

export function StepAIReadiness() {
  const { data, updateData } = useCheckup()
  const ai = data.aiReadiness
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    try {
      aiReadinessSchema.parse(ai)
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

  const aiToolOptions = [
    { value: 'ChatGPT', label: 'ChatGPT' },
    { value: 'Claude', label: 'Claude' },
    { value: 'Midjourney/DALL-E', label: 'Image Generators (Midjourney, DALL-E)' },
    { value: 'Copilot', label: 'Microsoft Copilot' },
    { value: 'Custom AI', label: 'Custom AI Solutions' }
  ]

  const aiDepartmentOptions = [
    { value: 'Marketing', label: 'Marketing & Content' },
    { value: 'Customer Service', label: 'Customer Service / Support' },
    { value: 'Sales', label: 'Sales & Lead Gen' },
    { value: 'Operations', label: 'Operations & Logistics' },
    { value: 'Finance', label: 'Finance & Accounting' },
    { value: 'HR', label: 'Human Resources' }
  ]

  return (
    <div className="space-y-6 max-w-2xl mx-auto" onBlur={validate}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">AI Readiness</h2>
        <p className="text-gray-600">Let's see how prepared your business is to leverage Artificial Intelligence.</p>
      </div>

      <div className="space-y-4">
        <FormSwitch
          label="Are you currently using AI tools in your business?"
          checked={ai.usesAI || false}
          onChange={(checked) => updateData('aiReadiness', { usesAI: checked })}
          delay={0.1}
        />

        {ai.usesAI && (
          <div className="pt-4 border-t border-gray-100">
            <FormMultiSelect
              label="Which AI tools are you currently using?"
              options={aiToolOptions}
              selected={ai.aiTools}
              onChange={(selected) => updateData('aiReadiness', { aiTools: selected })}
              error={errors.aiTools}
              delay={0.15}
            />
          </div>
        )}

        <div className="pt-4 border-t border-gray-100">
          <FormSwitch
            label="Are you interested in automating workflows with AI?"
            checked={ai.interestedInAI || false}
            onChange={(checked) => updateData('aiReadiness', { interestedInAI: checked })}
            delay={0.2}
          />
        </div>

        {(ai.usesAI || ai.interestedInAI) && (
          <div className="pt-4 border-t border-gray-100">
            <FormMultiSelect
              label="Which areas would benefit most from AI?"
              options={aiDepartmentOptions}
              selected={ai.aiDepartments}
              onChange={(selected) => updateData('aiReadiness', { aiDepartments: selected })}
              error={errors.aiDepartments}
              delay={0.25}
            />
          </div>
        )}
      </div>
    </div>
  )
}

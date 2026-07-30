'use client'

import { useCheckup } from '../checkup-context'
import { FormSelect, FormInput, FormSwitch, FormMultiSelect } from './shared-inputs'
import { businessCategorySchema } from '@/lib/validations/checkup'
import { getIndustryFields, INDUSTRIES } from '@/lib/industry-logic'
import { useState } from 'react'
import { ZodError } from 'zod'
import { RevealWrapper } from './shared-inputs'

export function StepCategory() {
  const { data, updateData } = useCheckup()
  const categoryData = data.businessCategory
  const [errors, setErrors] = useState<Record<string, string>>({})

  const industryFields = getIndustryFields(categoryData.category)

  const validate = () => {
    try {
      businessCategorySchema.parse(categoryData)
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

  const renderIndustryField = (field: any, index: number) => {
    const value = categoryData.industrySpecific[field.id]
    const onChange = (newVal: any) => {
      updateData('businessCategory', {
        industrySpecific: {
          ...categoryData.industrySpecific,
          [field.id]: newVal
        }
      })
    }

    switch (field.type) {
      case 'text':
      case 'number':
        return (
          <FormInput
            key={field.id}
            label={field.label}
            type={field.type}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            delay={0.2 + index * 0.05}
          />
        )
      case 'switch':
        return (
          <FormSwitch
            key={field.id}
            label={field.label}
            checked={!!value}
            onChange={onChange}
            delay={0.2 + index * 0.05}
          />
        )
      case 'select':
        return (
          <FormSelect
            key={field.id}
            label={field.label}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            options={(field.options || []).map((o: string) => ({ value: o, label: o }))}
            delay={0.2 + index * 0.05}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto" onBlur={validate}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Business Category</h2>
        <p className="text-gray-600">Tell us about your industry to personalise the assessment.</p>
      </div>

      <div className="space-y-6">
        <FormSelect
          label="Primary Industry"
          required
          value={categoryData.category}
          onChange={(e) => {
            updateData('businessCategory', { 
              category: e.target.value,
              industrySpecific: {} // Reset specific fields when industry changes
            })
          }}
          error={errors.category}
          options={INDUSTRIES.map(i => ({ value: i, label: i }))}
          delay={0.1}
        />

        {industryFields.length > 0 && (
          <div className="pt-4 border-t border-gray-100">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Industry Specifics</h3>
            <div className="space-y-4">
              {industryFields.map((field, index) => renderIndustryField(field, index))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

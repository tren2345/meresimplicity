'use client'

import { useCheckup } from '../checkup-context'
import { FormInput, FormSelect, FormSwitch } from './shared-inputs'
import { LocationSelector } from '../location-selector'
import { businessInfoSchema } from '@/lib/validations/checkup'
import { useState } from 'react'
import { ZodError } from 'zod'

export function StepBusinessInfo() {
  const { data, updateData } = useCheckup()
  const info = data.businessInfo
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    try {
      businessInfoSchema.parse(info)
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
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Business Information</h2>
        <p className="text-gray-600">Let's start with the basics of your business.</p>
      </div>

      <div className="space-y-4">
        <FormInput
          label="Business Name"
          required
          value={info.businessName}
          onChange={(e) => updateData('businessInfo', { businessName: e.target.value })}
          error={errors.businessName}
          placeholder="e.g. Acme Corp"
          delay={0.1}
        />

        <FormInput
          label="Trading Name (if different)"
          value={info.tradingName}
          onChange={(e) => updateData('businessInfo', { tradingName: e.target.value })}
          error={errors.tradingName}
          placeholder="e.g. Acme Services"
          delay={0.15}
        />

        <LocationSelector />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            label="Address"
            value={info.address}
            onChange={(e) => updateData('businessInfo', { address: e.target.value })}
            error={errors.address}
            placeholder="123 Main St"
            delay={0.2}
          />
          <FormInput
            label="Postal Code"
            value={info.postalCode}
            onChange={(e) => updateData('businessInfo', { postalCode: e.target.value })}
            error={errors.postalCode}
            placeholder="1000"
            delay={0.25}
          />
        </div>

        <FormSelect
          label="Years in Business"
          required
          value={info.yearsInBusiness}
          onChange={(e) => updateData('businessInfo', { yearsInBusiness: e.target.value })}
          error={errors.yearsInBusiness}
          options={[
            { value: 'Less than 1 year', label: 'Less than 1 year' },
            { value: '1-3 years', label: '1-3 years' },
            { value: '3-5 years', label: '3-5 years' },
            { value: '5-10 years', label: '5-10 years' },
            { value: '10+ years', label: '10+ years' }
          ]}
          delay={0.3}
        />

        <FormSelect
          label="Registration Status"
          required
          value={info.registrationStatus}
          onChange={(e) => updateData('businessInfo', { registrationStatus: e.target.value })}
          error={errors.registrationStatus}
          options={[
            { value: 'Not registered yet', label: 'Not registered yet' },
            { value: 'Sole Proprietor', label: 'Sole Proprietor' },
            { value: 'Registered', label: 'Registered Company (PTY, LLC, etc.)' },
            { value: 'Non-profit', label: 'Non-profit Organisation' }
          ]}
          delay={0.35}
        />

        {info.registrationStatus === 'Registered' && (
          <FormInput
            label="Company Registration Number"
            required
            value={info.companyRegNumber}
            onChange={(e) => updateData('businessInfo', { companyRegNumber: e.target.value })}
            error={errors.companyRegNumber}
            placeholder="e.g. 2023/123456/07"
            delay={0.1}
          />
        )}

        <FormSwitch
          label="Is your business VAT registered?"
          checked={info.vatRegistered}
          onChange={(checked) => updateData('businessInfo', { vatRegistered: checked })}
          delay={0.4}
        />

        {info.vatRegistered && (
          <FormInput
            label="VAT/Tax Number"
            required
            value={info.taxNumber}
            onChange={(e) => updateData('businessInfo', { taxNumber: e.target.value })}
            error={errors.taxNumber}
            placeholder="e.g. 4123456789"
            delay={0.1}
          />
        )}
      </div>
    </div>
  )
}

'use client'

import { useCheckup } from '../checkup-context'
import { FormSelect, FormSwitch, FormMultiSelect } from './shared-inputs'
import { marketingSchema } from '@/lib/validations/checkup'
import { useState } from 'react'
import { ZodError } from 'zod'

export function StepMarketing() {
  const { data, updateData } = useCheckup()
  const marketing = data.marketing
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    try {
      marketingSchema.parse(marketing)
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

  const currentMethodOptions = [
    { value: 'Word of Mouth', label: 'Word of Mouth' },
    { value: 'Social Media', label: 'Social Media Organic' },
    { value: 'Paid Ads', label: 'Paid Advertising' },
    { value: 'SEO', label: 'SEO / Google Search' },
    { value: 'Email Marketing', label: 'Email Marketing' },
    { value: 'Events', label: 'Events / Networking' },
    { value: 'Traditional', label: 'Traditional (Print, Radio, TV)' },
    { value: 'None', label: 'None currently' }
  ]

  const platformOptions = [
    { value: 'Google Ads', label: 'Google Ads' },
    { value: 'Meta Ads', label: 'Meta (Facebook/Instagram) Ads' },
    { value: 'LinkedIn Ads', label: 'LinkedIn Ads' },
    { value: 'TikTok Ads', label: 'TikTok Ads' },
    { value: 'Local Print/Radio', label: 'Local Print/Radio' }
  ]

  return (
    <div className="space-y-6 max-w-2xl mx-auto" onBlur={validate}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Marketing</h2>
        <p className="text-gray-600">Tell us how you currently attract and retain customers.</p>
      </div>

      <div className="space-y-4">
        <FormMultiSelect
          label="Current Marketing Methods"
          options={currentMethodOptions}
          selected={marketing.currentMethods}
          onChange={(selected) => updateData('marketing', { currentMethods: selected })}
          error={errors.currentMethods}
          delay={0.1}
        />

        <FormSelect
          label="Monthly Marketing Budget"
          required
          value={marketing.budget}
          onChange={(e) => updateData('marketing', { budget: e.target.value })}
          error={errors.budget}
          options={[
            { value: 'Zero', label: 'R0 (Organic only)' },
            { value: 'Under R5,000', label: 'Under R5,000' },
            { value: 'R5,000 - R15,000', label: 'R5,000 - R15,000' },
            { value: 'R15,000 - R50,000', label: 'R15,000 - R50,000' },
            { value: 'Over R50,000', label: 'Over R50,000' }
          ]}
          delay={0.15}
        />

        {marketing.budget !== 'Zero' && marketing.budget !== '' && (
          <div className="pt-4 border-t border-gray-100">
            <FormMultiSelect
              label="Which platforms do you run paid ads on?"
              options={platformOptions}
              selected={marketing.adPlatforms}
              onChange={(selected) => updateData('marketing', { adPlatforms: selected })}
              error={errors.adPlatforms}
              delay={0.2}
            />
          </div>
        )}

        <div className="pt-4 border-t border-gray-100 space-y-2">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Customer Engagement</h3>
          
          <FormSwitch
            label="Do you have an active CRM (Customer Relationship Management) system?"
            checked={marketing.crm || false}
            onChange={(checked) => updateData('marketing', { crm: checked })}
            delay={0.25}
          />
          <FormSwitch
            label="Do you use automated email marketing?"
            checked={marketing.emailMarketing || false}
            onChange={(checked) => updateData('marketing', { emailMarketing: checked })}
            delay={0.3}
          />
          <FormSwitch
            label="Do you send a regular newsletter?"
            checked={marketing.newsletter || false}
            onChange={(checked) => updateData('marketing', { newsletter: checked })}
            delay={0.35}
          />
          <FormSwitch
            label="Do you actively collect Google Reviews?"
            checked={marketing.googleReviews || false}
            onChange={(checked) => updateData('marketing', { googleReviews: checked })}
            delay={0.4}
          />
          <FormSwitch
            label="Do you have a specific strategy for customer retention?"
            checked={marketing.customerRetention || false}
            onChange={(checked) => updateData('marketing', { customerRetention: checked })}
            delay={0.45}
          />
          <FormSwitch
            label="Do you have a structured referral programme?"
            checked={marketing.referralProgram || false}
            onChange={(checked) => updateData('marketing', { referralProgram: checked })}
            delay={0.5}
          />
        </div>
      </div>
    </div>
  )
}

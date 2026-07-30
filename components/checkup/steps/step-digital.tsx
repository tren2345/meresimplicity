'use client'

import { useCheckup } from '../checkup-context'
import { FormSelect, FormInput, FormSwitch, FormMultiSelect } from './shared-inputs'
import { digitalPresenceSchema } from '@/lib/validations/checkup'
import { useState } from 'react'
import { ZodError } from 'zod'

export function StepDigital() {
  const { data, updateData } = useCheckup()
  const digital = data.digitalPresence
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    try {
      digitalPresenceSchema.parse(digital)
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

  const socialOptions = [
    { value: 'Facebook', label: 'Facebook' },
    { value: 'Instagram', label: 'Instagram' },
    { value: 'LinkedIn', label: 'LinkedIn' },
    { value: 'Twitter/X', label: 'Twitter/X' },
    { value: 'TikTok', label: 'TikTok' },
    { value: 'YouTube', label: 'YouTube' },
    { value: 'Pinterest', label: 'Pinterest' }
  ]

  return (
    <div className="space-y-6 max-w-2xl mx-auto" onBlur={validate}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Digital Presence</h2>
        <p className="text-gray-600">Let's look at your current online footprint.</p>
      </div>

      <div className="space-y-4">
        <FormSelect
          label="Website Status"
          required
          value={digital.websiteStatus}
          onChange={(e) => updateData('digitalPresence', { websiteStatus: e.target.value })}
          error={errors.websiteStatus}
          options={[
            { value: 'No website', label: 'I do not have a website' },
            { value: 'Under Construction', label: 'Currently being built' },
            { value: 'Basic', label: 'I have a basic/informational site' },
            { value: 'E-commerce', label: 'I have a full e-commerce site' },
            { value: 'Outdated', label: 'I have a site but it needs updating' }
          ]}
          delay={0.1}
        />

        {['Basic', 'E-commerce', 'Outdated'].includes(digital.websiteStatus) && (
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <FormInput
              label="Website Domain"
              value={digital.domain}
              onChange={(e) => updateData('digitalPresence', { domain: e.target.value })}
              error={errors.domain}
              placeholder="www.example.com"
              delay={0.15}
            />

            <FormInput
              label="Where is it hosted? (Optional)"
              value={digital.hosting}
              onChange={(e) => updateData('digitalPresence', { hosting: e.target.value })}
              error={errors.hosting}
              placeholder="e.g. Xneelo, Hostinger, Shopify..."
              delay={0.2}
            />

            <FormSelect
              label="When was it last updated?"
              value={digital.lastUpdated}
              onChange={(e) => updateData('digitalPresence', { lastUpdated: e.target.value })}
              error={errors.lastUpdated}
              options={[
                { value: 'In the last month', label: 'In the last month' },
                { value: 'In the last 6 months', label: 'In the last 6 months' },
                { value: 'In the last year', label: 'In the last year' },
                { value: 'Over a year ago', label: 'Over a year ago' }
              ]}
              delay={0.25}
            />

            <div className="space-y-2">
              <FormSwitch
                label="Does it have an SSL Certificate? (Padlock icon)"
                checked={digital.ssl || false}
                onChange={(checked) => updateData('digitalPresence', { ssl: checked })}
                delay={0.3}
              />
              <FormSwitch
                label="Is it Mobile Friendly?"
                checked={digital.mobileFriendly || false}
                onChange={(checked) => updateData('digitalPresence', { mobileFriendly: checked })}
                delay={0.35}
              />
              <FormSwitch
                label="Are you doing SEO? (Search Engine Optimisation)"
                checked={digital.seo || false}
                onChange={(checked) => updateData('digitalPresence', { seo: checked })}
                delay={0.4}
              />
              <FormSwitch
                label="Do you have Google Analytics installed?"
                checked={digital.googleAnalytics || false}
                onChange={(checked) => updateData('digitalPresence', { googleAnalytics: checked })}
                delay={0.45}
              />
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-gray-100">
          <FormMultiSelect
            label="Which Social Media platforms do you use for business?"
            options={socialOptions}
            selected={digital.socialMedia}
            onChange={(selected) => updateData('digitalPresence', { socialMedia: selected })}
            error={errors.socialMedia}
            delay={0.5}
          />
        </div>
      </div>
    </div>
  )
}

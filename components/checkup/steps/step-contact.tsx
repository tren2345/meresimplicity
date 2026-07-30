'use client'

import { useCheckup } from '../checkup-context'
import { FormInput } from './shared-inputs'
import { contactDetailsSchema } from '@/lib/validations/checkup'
import { useState } from 'react'
import { ZodError } from 'zod'

export function StepContact() {
  const { data, updateData } = useCheckup()
  const contact = data.contactDetails
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    try {
      contactDetailsSchema.parse(contact)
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
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Contact Details</h2>
        <p className="text-gray-600">How can we reach you with your results?</p>
      </div>

      <div className="space-y-4">
        <FormInput
          label="Full Name"
          required
          value={contact.fullName}
          onChange={(e) => updateData('contactDetails', { fullName: e.target.value })}
          error={errors.fullName}
          placeholder="Jane Doe"
          delay={0.1}
        />

        <FormInput
          label="Your Position/Role"
          required
          value={contact.position}
          onChange={(e) => updateData('contactDetails', { position: e.target.value })}
          error={errors.position}
          placeholder="e.g. Owner, CEO, Marketing Manager"
          delay={0.15}
        />

        <FormInput
          label="Email Address"
          type="email"
          required
          value={contact.email}
          onChange={(e) => updateData('contactDetails', { email: e.target.value })}
          error={errors.email}
          placeholder="jane@example.com"
          delay={0.2}
        />

        <FormInput
          label="Confirm Email Address"
          type="email"
          required
          value={contact.confirmEmail}
          onChange={(e) => updateData('contactDetails', { confirmEmail: e.target.value })}
          error={errors.confirmEmail}
          placeholder="jane@example.com"
          delay={0.25}
        />

        <div className="grid grid-cols-[100px_1fr] gap-4">
          <FormInput
            label="Code"
            required
            value={contact.countryCode}
            onChange={(e) => updateData('contactDetails', { countryCode: e.target.value })}
            error={errors.countryCode}
            placeholder="+27"
            delay={0.3}
          />
          <FormInput
            label="Phone Number"
            type="tel"
            required
            value={contact.phone}
            onChange={(e) => updateData('contactDetails', { phone: e.target.value })}
            error={errors.phone}
            placeholder="82 123 4567"
            delay={0.35}
          />
        </div>
      </div>
    </div>
  )
}

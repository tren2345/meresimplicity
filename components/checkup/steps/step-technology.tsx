'use client'

import { useCheckup } from '../checkup-context'
import { FormSelect, FormSwitch, FormMultiSelect } from './shared-inputs'
import { technologySchema } from '@/lib/validations/checkup'
import { useState } from 'react'
import { ZodError } from 'zod'

export function StepTechnology() {
  const { data, updateData } = useCheckup()
  const tech = data.technology
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    try {
      technologySchema.parse(tech)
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

  const deviceOptions = [
    { value: 'Desktops', label: 'Desktop Computers' },
    { value: 'Laptops', label: 'Laptops' },
    { value: 'Tablets', label: 'Tablets' },
    { value: 'Mobile Phones', label: 'Company Mobile Phones' },
    { value: 'Servers', label: 'On-premise Servers' }
  ]

  return (
    <div className="space-y-6 max-w-2xl mx-auto" onBlur={validate}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Technology & Security</h2>
        <p className="text-gray-600">Tell us about your IT infrastructure and security measures.</p>
      </div>

      <div className="space-y-4">
        <FormSelect
          label="Primary Operating System"
          required
          value={tech.os}
          onChange={(e) => updateData('technology', { os: e.target.value })}
          error={errors.os}
          options={[
            { value: 'Windows', label: 'Windows PC' },
            { value: 'macOS', label: 'Apple Mac' },
            { value: 'Mixed', label: 'Mixed Environment (PC & Mac)' },
            { value: 'Linux', label: 'Linux' }
          ]}
          delay={0.1}
        />

        <FormMultiSelect
          label="What devices are actively used for work?"
          options={deviceOptions}
          selected={tech.devices}
          onChange={(selected) => updateData('technology', { devices: selected })}
          error={errors.devices}
          delay={0.15}
        />

        <div className="pt-4 border-t border-gray-100 space-y-2">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Software & Cloud</h3>
          
          <FormSwitch
            label="Do you use Microsoft 365?"
            checked={tech.microsoft365 || false}
            onChange={(checked) => updateData('technology', { microsoft365: checked })}
            delay={0.2}
          />
          <FormSwitch
            label="Do you use Google Workspace?"
            checked={tech.googleWorkspace || false}
            onChange={(checked) => updateData('technology', { googleWorkspace: checked })}
            delay={0.25}
          />
          <FormSwitch
            label="Do you use cloud storage for files?"
            checked={tech.cloudStorage || false}
            onChange={(checked) => updateData('technology', { cloudStorage: checked })}
            delay={0.3}
          />
        </div>

        <div className="pt-4 border-t border-gray-100 space-y-2">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Cybersecurity</h3>
          
          <FormSwitch
            label="Have you ever had a cybersecurity incident?"
            checked={tech.cybersecurity || false}
            onChange={(checked) => updateData('technology', { cybersecurity: checked })}
            delay={0.35}
          />
          <FormSwitch
            label="Do you have automated daily backups?"
            checked={tech.backups || false}
            onChange={(checked) => updateData('technology', { backups: checked })}
            delay={0.4}
          />
          <FormSwitch
            label="Do you use a Password Manager?"
            checked={tech.passwordManager || false}
            onChange={(checked) => updateData('technology', { passwordManager: checked })}
            delay={0.45}
          />
          <FormSwitch
            label="Do you use a VPN for remote access?"
            checked={tech.vpn || false}
            onChange={(checked) => updateData('technology', { vpn: checked })}
            delay={0.5}
          />
          <FormSwitch
            label="Is there a hardware Firewall installed?"
            checked={tech.firewall || false}
            onChange={(checked) => updateData('technology', { firewall: checked })}
            delay={0.55}
          />
          <FormSwitch
            label="Is Antivirus installed on all devices?"
            checked={tech.antivirus || false}
            onChange={(checked) => updateData('technology', { antivirus: checked })}
            delay={0.6}
          />
          <FormSwitch
            label="Is Multi-Factor Authentication (MFA) enforced?"
            checked={tech.mfaEnabled || false}
            onChange={(checked) => updateData('technology', { mfaEnabled: checked })}
            delay={0.65}
          />
        </div>
      </div>
    </div>
  )
}

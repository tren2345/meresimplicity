'use client'

import { useCheckup } from '../checkup-context'
import { FormSwitch } from './shared-inputs'
import { operationsSchema } from '@/lib/validations/checkup'
import { useState } from 'react'
import { ZodError } from 'zod'

export function StepOperations() {
  const { data, updateData } = useCheckup()
  const operations = data.operations
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    try {
      operationsSchema.parse(operations)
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
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Operations & Processes</h2>
        <p className="text-gray-600">Which of these systems or processes are currently digitised in your business?</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-2">
        <FormSwitch
          label="Inventory / Stock Management"
          checked={operations.inventory}
          onChange={(checked) => updateData('operations', { inventory: checked })}
          delay={0.1}
        />
        <FormSwitch
          label="Online Booking / Scheduling"
          checked={operations.booking}
          onChange={(checked) => updateData('operations', { booking: checked })}
          delay={0.15}
        />
        <FormSwitch
          label="Accounting & Invoicing (e.g. Xero, Sage)"
          checked={operations.accounting}
          onChange={(checked) => updateData('operations', { accounting: checked })}
          delay={0.2}
        />
        <FormSwitch
          label="Cloud Document Storage (Google Drive, Dropbox)"
          checked={operations.cloudStorage}
          onChange={(checked) => updateData('operations', { cloudStorage: checked })}
          delay={0.25}
        />
        <FormSwitch
          label="Digital Document Signing (e.g. DocuSign)"
          checked={operations.documentMgmt}
          onChange={(checked) => updateData('operations', { documentMgmt: checked })}
          delay={0.3}
        />
        <FormSwitch
          label="Task / Project Management (e.g. Asana, Trello)"
          checked={operations.taskMgmt}
          onChange={(checked) => updateData('operations', { taskMgmt: checked })}
          delay={0.35}
        />
        <FormSwitch
          label="Digital Payroll / HR System"
          checked={operations.payroll}
          onChange={(checked) => updateData('operations', { payroll: checked })}
          delay={0.4}
        />
        <FormSwitch
          label="Workflow Automations (e.g. Zapier, Make)"
          checked={operations.automation}
          onChange={(checked) => updateData('operations', { automation: checked })}
          delay={0.45}
        />
        <FormSwitch
          label="Online Payment Gateways (e.g. PayFast, Yoco)"
          checked={operations.onlinePayments}
          onChange={(checked) => updateData('operations', { onlinePayments: checked })}
          delay={0.5}
        />
      </div>
    </div>
  )
}

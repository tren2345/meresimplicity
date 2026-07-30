'use client'

import { useCheckup } from '../checkup-context'
import { FormSwitch } from './shared-inputs'
import { checkupSchema } from '@/lib/validations/checkup'
import { useState } from 'react'
import { ZodError } from 'zod'

export function StepReview() {
  const { data, updateData, isSubmitted, submitForm } = useCheckup()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = () => {
    try {
      checkupSchema.parse(data)
      setErrors({})
      return true
    } catch (e) {
      if (e instanceof ZodError) {
        const newErrors: Record<string, string> = {}
        e.issues.forEach(err => {
          if (err.path[0]) {
             // For nested paths, join them for easier display if needed, but here we just store the top level error or specific field error
             const pathKey = err.path.join('.')
             newErrors[pathKey] = err.message
          }
        })
        setErrors(newErrors)
      }
      return false
    }
  }

  const handleSubmit = async () => {
    if (!validate()) return
    
    setIsSubmitting(true)
    await submitForm()
    setIsSubmitting(false)
  }

  const sections = [
    { title: 'Business Info', values: [data.businessInfo.businessName, data.businessInfo.country] },
    { title: 'Contact Details', values: [data.contactDetails.fullName, data.contactDetails.email] },
    { title: 'Category', values: [data.businessCategory.category] },
    { title: 'Team', values: [`${data.team.employees} employees`, data.team.workModel] },
    { title: 'Digital', values: [data.digitalPresence.websiteStatus] },
    { title: 'Sales', values: [data.sales.monthlyRevenue, data.sales.biggestSalesChallenge] },
    { title: 'Goals', values: data.businessGoals.goals.slice(0,2) }, // just preview a few
  ]

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Review Your Answers</h2>
        <p className="text-gray-600">Please review your information before we generate your custom report.</p>
      </div>

      {Object.keys(errors).length > 0 && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-md">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Please fix the following errors:</h3>
              <ul className="mt-2 text-sm text-red-700 list-disc list-inside">
                {Object.entries(errors).map(([key, msg]) => (
                   <li key={key}>{key.replace(/\./g, ' -> ')}: {msg}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="divide-y divide-gray-100">
          {sections.map((section, idx) => (
            <div key={idx} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between">
              <h3 className="text-sm font-medium text-gray-500 mb-2 sm:mb-0 sm:w-1/3">{section.title}</h3>
              <div className="text-sm text-gray-900 sm:w-2/3">
                {section.values.filter(Boolean).join(', ') || 'Not specified'}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
        <FormSwitch
          label="I consent to Mere Simplicity processing my data to generate my report."
          required
          checked={data.consentGiven}
          onChange={(checked) => {
            updateData('consentGiven', checked as any)
            if (errors.consentGiven) {
              setErrors(prev => { const newE = {...prev}; delete newE.consentGiven; return newE })
            }
          }}
          delay={0.1}
          error={errors.consentGiven}
        />
      </div>

      <div className="flex justify-end pt-4">
        <button
          onClick={handleSubmit}
          disabled={isSubmitting || !data.consentGiven}
          className={`px-8 py-3 rounded-lg font-medium text-white transition-all shadow-md flex items-center justify-center min-w-[200px] ${isSubmitting || !data.consentGiven ? 'bg-gray-400 cursor-not-allowed' : 'bg-black hover:bg-gray-800 hover:shadow-lg'}`}
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analysing Data...
            </span>
          ) : (
            'Generate My Report'
          )}
        </button>
      </div>
    </div>
  )
}

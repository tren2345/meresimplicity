'use client'

import { useCheckup } from './checkup-context'
import { CheckupResultsDashboard } from './checkup-results'
import { StepBusinessInfo } from './steps/step-business-info'
import { StepContact } from './steps/step-contact'
import { StepCategory } from './steps/step-category'
import { StepTeam } from './steps/step-team'
import { StepDigital } from './steps/step-digital'
import { StepSales } from './steps/step-sales'
import { StepMarketing } from './steps/step-marketing'
import { StepOperations } from './steps/step-operations'
import { StepTechnology } from './steps/step-technology'
import { StepAIReadiness } from './steps/step-ai-readiness'
import { StepGoals } from './steps/step-goals'
import { StepPainPoints } from './steps/step-pain-points'
import { StepReview } from './steps/step-review'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const sectionTitles = [
  'Business Info',
  'Contact Details',
  'Business Category',
  'Team',
  'Digital Presence',
  'Sales',
  'Marketing',
  'Operations',
  'Technology',
  'AI Readiness',
  'Business Goals',
  'Pain Points',
  'Review'
];

export function CheckupLayout() {
  const { currentStep, isSubmitted, setStep, nextStep, prevStep, estimatedTimeRemaining } = useCheckup()
  const totalSteps = 13 // 12 sections + 1 review. The 14th is the results page handled via isSubmitted or step 14 check
  const progress = Math.round((currentStep / totalSteps) * 100)

  if (isSubmitted || currentStep > 13) {
    return <CheckupResultsDashboard />
  }

  const currentTitle = sectionTitles[currentStep - 1] || 'Assessment'

  return (
    <div className="mx-auto max-w-5xl w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
      
      {/* Sidebar for Desktop Navigation */}
      <div className="hidden md:block w-64 flex-shrink-0">
        <div className="sticky top-8">
          <div className="mb-8">
             <Image 
               src="/media/logo.PNG" 
               alt="Mere Simplicity" 
               width={180} 
               height={60} 
               className="object-contain h-8 w-auto" 
               priority
             />
          </div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">Assessment Progress</h3>
          <nav className="space-y-1">
            {sectionTitles.map((title, idx) => {
              const stepNum = idx + 1;
              const isActive = stepNum === currentStep;
              const isPast = stepNum < currentStep;
              return (
                <button
                  key={stepNum}
                  onClick={() => isPast && setStep(stepNum)}
                  disabled={!isPast && !isActive}
                  className={`w-full flex items-center text-left px-3 py-2 text-sm rounded-md transition-colors ${
                    isActive 
                      ? 'bg-black text-white font-medium' 
                      : isPast 
                        ? 'text-gray-700 hover:bg-gray-100 cursor-pointer' 
                        : 'text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs mr-3 ${
                    isActive ? 'bg-white text-black' : isPast ? 'bg-gray-200 text-gray-700' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {isPast ? '✓' : stepNum}
                  </span>
                  {title}
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        {/* Intro Header */}
        {currentStep === 1 && (
          <div className="mb-10 text-center md:text-left">
            <div className="md:hidden flex justify-center mb-6">
              <Image 
                src="/media/logo.PNG" 
                alt="Mere Simplicity" 
                width={180} 
                height={60} 
                className="object-contain h-8 w-auto" 
                priority
              />
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-gray-900"
            >
              Smart Business Checkup
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="text-lg text-gray-600 max-w-2xl"
            >
              Let's build a comprehensive profile of your business to generate a personalised strategy report.
            </motion.p>
          </div>
        )}

        {/* Progress Bar & Header Mobile/Tablet */}
        <div className="mb-8 sticky top-0 z-20 bg-gray-50/90 backdrop-blur-md pb-4 pt-4 md:static md:bg-transparent md:backdrop-blur-none">
          <div className="flex items-end justify-between gap-4 mb-2">
            <div>
              <p className="font-mono text-xs tracking-wider uppercase text-gray-500 mb-1">
                {currentTitle}
              </p>
              <p className="text-sm text-gray-900 font-medium md:hidden">
                Step {currentStep} of {totalSteps}
              </p>
            </div>
            <div className="text-right">
               <span className="font-mono text-sm text-gray-500 block">
                {progress}%
              </span>
              <span className="text-xs text-gray-400">
                ~{estimatedTimeRemaining} min left
              </span>
            </div>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-black transition-[width] duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl p-6 sm:p-10 relative overflow-hidden min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 1 && <StepBusinessInfo />}
              {currentStep === 2 && <StepContact />}
              {currentStep === 3 && <StepCategory />}
              {currentStep === 4 && <StepTeam />}
              {currentStep === 5 && <StepDigital />}
              {currentStep === 6 && <StepSales />}
              {currentStep === 7 && <StepMarketing />}
              {currentStep === 8 && <StepOperations />}
              {currentStep === 9 && <StepTechnology />}
              {currentStep === 10 && <StepAIReadiness />}
              {currentStep === 11 && <StepGoals />}
              {currentStep === 12 && <StepPainPoints />}
              {currentStep === 13 && <StepReview />}
            </motion.div>
          </AnimatePresence>

          {/* Form Navigation */}
          {currentStep < 13 && (
            <div className="mt-10 flex justify-between pt-6 border-t border-gray-100">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`px-6 py-2.5 rounded-lg font-medium transition-colors ${
                  currentStep === 1 
                    ? 'text-gray-300 cursor-not-allowed' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Back
              </button>
              <button
                onClick={nextStep}
                className="px-8 py-2.5 rounded-lg font-medium text-white bg-black hover:bg-gray-800 transition-colors shadow-md flex items-center gap-2"
              >
                Continue
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

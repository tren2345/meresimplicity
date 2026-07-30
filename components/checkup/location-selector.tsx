'use client'

import { useState, useEffect } from 'react'
import { Country, State, City, ICountry, IState, ICity } from 'country-state-city'
import { useCheckup } from './checkup-context'
import { RevealWrapper } from './steps/shared-inputs' // Need to export RevealWrapper from shared-inputs

export function LocationSelector() {
  const { data, updateData } = useCheckup()
  const businessInfo = data.businessInfo

  const [countries, setCountries] = useState<ICountry[]>([])
  const [states, setStates] = useState<IState[]>([])
  const [cities, setCities] = useState<ICity[]>([])

  useEffect(() => {
    setCountries(Country.getAllCountries())
  }, [])

  useEffect(() => {
    if (businessInfo.country) {
      const countryObj = countries.find(c => c.name === businessInfo.country)
      if (countryObj) {
        setStates(State.getStatesOfCountry(countryObj.isoCode))
      }
    } else {
      setStates([])
    }
  }, [businessInfo.country, countries])

  useEffect(() => {
    if (businessInfo.province && businessInfo.country) {
      const countryObj = countries.find(c => c.name === businessInfo.country)
      const stateObj = states.find(s => s.name === businessInfo.province)
      
      if (countryObj && stateObj) {
        setCities(City.getCitiesOfState(countryObj.isoCode, stateObj.isoCode))
      }
    } else {
      setCities([])
    }
  }, [businessInfo.province, businessInfo.country, countries, states])

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-900 flex items-center">
          Country <span className="text-red-500 ml-1">*</span>
        </label>
        <select
          value={businessInfo.country}
          onChange={(e) => {
            updateData('businessInfo', { country: e.target.value, province: '', city: '' })
          }}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-transparent focus:ring-2 focus:ring-black text-gray-900 appearance-none"
          style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: `right 0.5rem center`, backgroundRepeat: `no-repeat`, backgroundSize: `1.5em 1.5em`, paddingRight: `2.5rem` }}
        >
          <option value="">Select Country...</option>
          {countries.map(c => (
            <option key={c.isoCode} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-900 flex items-center">
          Province / State <span className="text-red-500 ml-1">*</span>
        </label>
        <select
          value={businessInfo.province}
          onChange={(e) => {
            updateData('businessInfo', { province: e.target.value, city: '' })
          }}
          disabled={states.length === 0}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-transparent focus:ring-2 focus:ring-black disabled:opacity-50 text-gray-900 appearance-none"
          style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: `right 0.5rem center`, backgroundRepeat: `no-repeat`, backgroundSize: `1.5em 1.5em`, paddingRight: `2.5rem` }}
        >
          <option value="">Select Province...</option>
          {states.map(s => (
            <option key={s.isoCode} value={s.name}>{s.name}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-900 flex items-center">
          City / Town <span className="text-red-500 ml-1">*</span>
        </label>
        {cities.length > 0 ? (
          <select
            value={businessInfo.city}
            onChange={(e) => updateData('businessInfo', { city: e.target.value })}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-transparent focus:ring-2 focus:ring-black text-gray-900 appearance-none"
            style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: `right 0.5rem center`, backgroundRepeat: `no-repeat`, backgroundSize: `1.5em 1.5em`, paddingRight: `2.5rem` }}
          >
            <option value="">Select City...</option>
            {cities.map(c => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        ) : (
          <input
            type="text"
            value={businessInfo.city}
            onChange={(e) => updateData('businessInfo', { city: e.target.value })}
            disabled={!businessInfo.province}
            placeholder="Type city name..."
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-transparent focus:ring-2 focus:ring-black disabled:opacity-50 text-gray-900"
          />
        )}
      </div>
    </div>
  )
}

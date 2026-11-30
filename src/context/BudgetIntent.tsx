import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ServiceId } from '../data/services'

export type BudgetIntent = {
  id: number
  service: ServiceId
  project?: string
  message?: string
}

type BudgetIntentValue = {
  intent: BudgetIntent | null
  requestBudget: (options?: {
    service?: ServiceId
    project?: string
    message?: string
  }) => void
}

const BudgetIntentContext = createContext<BudgetIntentValue | null>(null)

export function BudgetIntentProvider({ children }: { children: ReactNode }) {
  const [intent, setIntent] = useState<BudgetIntent | null>(null)

  const requestBudget = useCallback<BudgetIntentValue['requestBudget']>((options = {}) => {
    setIntent({
      id: Date.now(),
      service: options.service ?? 'desenvolvimento',
      project: options.project,
      message: options.message,
    })

    if (!window.location.hash.startsWith('#/servicos')) {
      window.location.hash = '#/servicos'
    }
  }, [])

  const value = useMemo(
    () => ({ intent, requestBudget }),
    [intent, requestBudget],
  )

  return <BudgetIntentContext.Provider value={value}>{children}</BudgetIntentContext.Provider>
}

export function useBudgetIntent(): BudgetIntentValue {
  const context = useContext(BudgetIntentContext)
  if (!context) {
    throw new Error('useBudgetIntent deve ser usado dentro de BudgetIntentProvider')
  }
  return context
}

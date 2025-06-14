import { useState, useEffect } from 'react'
import type { Operator, CreateOperatorRequest, UpdateOperatorRequest } from '@/types/operator'
import { operatorService } from '@/services/operatorService'
import { useToast } from '@/context/ToastContext'

interface UseOperatorFormProps {
  operator?: Operator | null
  onSuccess: () => void
}

interface OperatorFormData {
  operatorName: string
  email: string
  contactNumber: string
  contactPerson: string
  // Address Information
  country: string
  city: string
  postalAddress: string
  officeAddress: string
  // Financial Details
  vatNumber: string
  accountUser: string
  paymentType: 'PREPAID' | 'ACCOUNT'
  receiveBookingConfirmation: boolean
  // Cities of Operation
  citiesOfOperation: string[]
}

const initialFormData: OperatorFormData = {
  operatorName: '',
  email: '',
  contactNumber: '',
  contactPerson: '',
  // Address Information
  country: '',
  city: '',
  postalAddress: '',
  officeAddress: '',
  // Financial Details
  vatNumber: '',
  accountUser: '',
  paymentType: 'PREPAID',
  receiveBookingConfirmation: false,
  // Cities of Operation
  citiesOfOperation: []
}

export function useOperatorForm({ operator, onSuccess }: UseOperatorFormProps) {
  const [formData, setFormData] = useState<OperatorFormData>(initialFormData)
  const [loading, setLoading] = useState(false)
  const toast = useToast()

  const isEditing = !!operator

  useEffect(() => {
    if (operator) {
      setFormData({
        operatorName: operator.operatorName || '',
        email: operator.email || '',
        contactNumber: operator.contactNumber || '',
        contactPerson: operator.contactPerson || '',
        // Address Information
        country: operator.country || '',
        city: operator.city || '',
        postalAddress: operator.postalAddress || '',
        officeAddress: operator.officeAddress || '',
        // Financial Details
        vatNumber: operator.vatNumber || '',
        accountUser: operator.accountUser || '',
        paymentType: operator.paymentType || 'PREPAID',
        receiveBookingConfirmation: operator.receiveBookingConfirmation || false,
        // Cities of Operation
        citiesOfOperation: operator.citiesOfOperation || []
      })
    } else {
      setFormData(initialFormData)
    }
  }, [operator])

  const handleInputChange = (field: string, value: string | boolean | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: field === 'receiveBookingConfirmation' 
        ? value === 'true' || value === true 
        : field === 'citiesOfOperation'
        ? value
        : value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.operatorName.trim() || !formData.email.trim()) {
      toast.error('Operator name and email are required')
      return
    }

    setLoading(true)
    try {
      if (isEditing) {
        const updateData: UpdateOperatorRequest = {
          id: operator!.id,
          operatorName: formData.operatorName,
          email: formData.email,
          contactNumber: formData.contactNumber || undefined,
          contactPerson: formData.contactPerson || undefined,
          // Address Information
          country: formData.country || undefined,
          city: formData.city || undefined,
          postalAddress: formData.postalAddress || undefined,
          officeAddress: formData.officeAddress || undefined,
          // Financial Details
          vatNumber: formData.vatNumber || undefined,
          accountUser: formData.accountUser || undefined,
          paymentType: formData.paymentType,
          receiveBookingConfirmation: formData.receiveBookingConfirmation,
          // Cities of Operation
          citiesOfOperation: formData.citiesOfOperation
        }
        await operatorService.updateOperator(updateData)
        toast.success('Operator updated successfully')
      } else {
        const createData: CreateOperatorRequest = {
          operatorName: formData.operatorName,
          email: formData.email,
          contactNumber: formData.contactNumber || undefined,
          contactPerson: formData.contactPerson || undefined,
          // Address Information
          country: formData.country || undefined,
          city: formData.city || undefined,
          postalAddress: formData.postalAddress || undefined,
          officeAddress: formData.officeAddress || undefined,
          // Financial Details
          vatNumber: formData.vatNumber || undefined,
          accountUser: formData.accountUser || undefined,
          paymentType: formData.paymentType,
          receiveBookingConfirmation: formData.receiveBookingConfirmation,
          // Cities of Operation
          citiesOfOperation: formData.citiesOfOperation
        }
        await operatorService.createOperator(createData)
        toast.success('Operator created successfully')
      }
      onSuccess()
    } catch (error) {
      toast.error(isEditing ? 'Failed to update operator' : 'Failed to create operator')
      console.error('Error saving operator:', error)
    } finally {
      setLoading(false)
    }
  }

  return {
    formData,
    loading,
    isEditing,
    handleInputChange,
    handleSubmit
  }
}

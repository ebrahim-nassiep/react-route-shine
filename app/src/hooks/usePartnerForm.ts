import { useState, useEffect } from 'react'
import type { Partner, CreatePartnerRequest, UpdatePartnerRequest } from '@/types/partner'
import { partnerService } from '@/services/partnerService'
import { useToast } from '@/context/ToastContext'

interface UsePartnerFormProps {
  partner?: Partner | null
  onSuccess: () => void
}

interface PartnerFormData {
  name: string
  email: string
  phone: string
  contactPerson: string
  // Partner Details
  partOfGroup: string
  sector: string
  businessRegistrationNumber: string
  website: string
  address: string
  // Financial Details
  vatNumber: string
  partnerRate: string
  accountingNumber: string
  accountUser: string
  paymentType: 'PREPAID' | 'ACCOUNT'
  receiveBookingConfirmation: boolean
  // Legacy fields for backward compatibility
  description: string
}

const initialFormData: PartnerFormData = {
  name: '',
  email: '',
  phone: '',
  contactPerson: '',
  // Partner Details
  partOfGroup: '',
  sector: '',
  businessRegistrationNumber: '',
  website: '',
  address: '',
  // Financial Details
  vatNumber: '',
  partnerRate: '',
  accountingNumber: '',
  accountUser: '',
  paymentType: 'PREPAID',
  receiveBookingConfirmation: false,
  // Legacy fields
  description: ''
}

export function usePartnerForm({ partner, onSuccess }: UsePartnerFormProps) {
  const [formData, setFormData] = useState<PartnerFormData>(initialFormData)
  const [loading, setLoading] = useState(false)
  const toast = useToast()

  const isEditing = !!partner

  useEffect(() => {
    if (partner) {
      setFormData({
        name: partner.name || '',
        email: partner.email || '',
        phone: partner.phone || '',
        contactPerson: partner.contactPerson || '',
        // Partner Details
        partOfGroup: (partner as any).partOfGroup || '',
        sector: (partner as any).sector || '',
        businessRegistrationNumber: partner.businessRegistrationNumber || '',
        website: partner.website || '',
        address: partner.address || '',
        // Financial Details
        vatNumber: partner.taxNumber || '',
        partnerRate: partner.commissionRate?.toString() || '',
        accountingNumber: (partner as any).accountingNumber || '',
        accountUser: (partner as any).accountUser || '',
        paymentType: (partner as any).paymentType || 'PREPAID',
        receiveBookingConfirmation: (partner as any).receiveBookingConfirmation || false,
        // Legacy fields
        description: partner.description || ''
      })
    } else {
      setFormData(initialFormData)
    }
  }, [partner])

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: field === 'receiveBookingConfirmation' ? value === 'true' || value === true : value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error('Name and email are required')
      return
    }

    setLoading(true)
    try {
      if (isEditing) {
        const updateData: UpdatePartnerRequest = {
          id: partner!.id,
          name: formData.name,
          email: formData.email,
          phone: formData.phone || undefined,
          address: formData.address || undefined,
          website: formData.website || undefined,
          description: formData.description || undefined,
          contactPerson: formData.contactPerson || undefined,
          businessRegistrationNumber: formData.businessRegistrationNumber || undefined,
          taxNumber: formData.vatNumber || undefined,
          commissionRate: formData.partnerRate ? parseFloat(formData.partnerRate) : undefined,
          // New fields
          partOfGroup: formData.partOfGroup || undefined,
          sector: formData.sector || undefined,
          vatNumber: formData.vatNumber || undefined,
          partnerRate: formData.partnerRate ? parseFloat(formData.partnerRate) : undefined,
          accountingNumber: formData.accountingNumber || undefined,
          accountUser: formData.accountUser || undefined,
          paymentType: formData.paymentType,
          receiveBookingConfirmation: formData.receiveBookingConfirmation
        }
        await partnerService.updatePartner(updateData)
      } else {
        const createData: CreatePartnerRequest = {
          name: formData.name,
          email: formData.email,
          phone: formData.phone || undefined,
          address: formData.address || undefined,
          website: formData.website || undefined,
          description: formData.description || undefined,
          contactPerson: formData.contactPerson || undefined,
          businessRegistrationNumber: formData.businessRegistrationNumber || undefined,
          taxNumber: formData.vatNumber || undefined,
          commissionRate: formData.partnerRate ? parseFloat(formData.partnerRate) : undefined,
          // New fields
          partOfGroup: formData.partOfGroup || undefined,
          sector: formData.sector || undefined,
          vatNumber: formData.vatNumber || undefined,
          partnerRate: formData.partnerRate ? parseFloat(formData.partnerRate) : undefined,
          accountingNumber: formData.accountingNumber || undefined,
          accountUser: formData.accountUser || undefined,
          paymentType: formData.paymentType,
          receiveBookingConfirmation: formData.receiveBookingConfirmation
        }
        await partnerService.createPartner(createData)
      }
      onSuccess()
    } catch (error) {
      toast.error(isEditing ? 'Failed to update partner' : 'Failed to create partner')
      console.error('Error saving partner:', error)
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

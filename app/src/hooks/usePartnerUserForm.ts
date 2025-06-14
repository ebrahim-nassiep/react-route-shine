import { useState, useEffect } from 'react'
import type { PartnerUser, CreatePartnerUserRequest, UpdatePartnerUserRequest } from '@/types/partnerUser'
import type { Partner } from '@/types/partner'
import { partnerUserService } from '@/services/partnerUserService'
import { useToast } from '@/context/ToastContext'

interface UsePartnerUserFormProps {
  user?: PartnerUser | null
  partner: Partner
  onSuccess: () => void
}

interface PartnerUserFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  role: 'ADMIN' | 'USER' | 'VIEWER'
  status: 'ACTIVE' | 'INACTIVE' | 'PENDING'
}

const initialFormData: PartnerUserFormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  role: 'USER',
  status: 'ACTIVE'
}

export function usePartnerUserForm({ user, partner, onSuccess }: UsePartnerUserFormProps) {
  const [formData, setFormData] = useState<PartnerUserFormData>(initialFormData)
  const [loading, setLoading] = useState(false)
  const toast = useToast()

  const isEditing = !!user

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        role: user.role || 'USER',
        status: user.status || 'ACTIVE'
      })
    } else {
      setFormData(initialFormData)
    }
  }, [user])

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim()) {
      toast.error('First name, last name, and email are required')
      return
    }

    setLoading(true)
    try {
      if (isEditing) {
        const updateData: UpdatePartnerUserRequest = {
          id: user!.id,
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone || undefined,
          role: formData.role,
          status: formData.status
        }
        await partnerUserService.updatePartnerUser(updateData)
        toast.success('User updated successfully')
      } else {
        const createData: CreatePartnerUserRequest = {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone || undefined,
          role: formData.role,
          partnerId: partner.id,
          status: formData.status
        }
        await partnerUserService.createPartnerUser(createData)
        toast.success('User created successfully')
      }
      
      onSuccess()
    } catch (error) {
      toast.error(isEditing ? 'Failed to update user' : 'Failed to create user')
      console.error('Error saving user:', error)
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

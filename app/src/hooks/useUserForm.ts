import { useState, useEffect } from 'react'
import type { User, UserCreateRequest, UserUpdateRequest } from '@/services/userService'
import { userService } from '@/services/userService'
import { useToast } from '@/context/ToastContext'

interface UseUserFormProps {
  user?: User | null
  onSuccess: () => void
}

interface UserFormData {
  role: string
  email: string
  mobileNumber: string
  title: string
  firstName: string
  lastName: string
  dateOfBirth: string
  placeOfBirth: string
  homeLanguage: string
  idNumber: string
  passportNumber: string
  taxReferenceNumber: string
  taxOffice: string
  race: string
  nationality: string
  password: string
}

const initialFormData: UserFormData = {
  role: '',
  email: '',
  mobileNumber: '',
  title: '',
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  placeOfBirth: '',
  homeLanguage: '',
  idNumber: '',
  passportNumber: '',
  taxReferenceNumber: '',
  taxOffice: '',
  race: '',
  nationality: '',
  password: ''
}

export function useUserForm({ user, onSuccess }: UseUserFormProps) {
  const [formData, setFormData] = useState<UserFormData>(initialFormData)
  const [loading, setLoading] = useState(false)
  const toast = useToast()

  const isEditing = !!user

  useEffect(() => {
    if (user) {
      setFormData({
        role: user.role || '',
        email: user.email || '',
        mobileNumber: user.mobileNumber || '',
        title: user.title || '',
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        dateOfBirth: user.dateOfBirth || '',
        placeOfBirth: user.placeOfBirth || '',
        homeLanguage: user.homeLanguage || '',
        idNumber: user.idNumber || '',
        passportNumber: user.passportNumber || '',
        taxReferenceNumber: user.taxReferenceNumber || '',
        taxOffice: user.taxOffice || '',
        race: user.race || '',
        nationality: user.nationality || '',
        password: ''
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
    setLoading(true)

    try {
      if (isEditing) {
        const updateData: UpdateUserRequest = {
          id: user!.id,
          ...formData
        }
        await userService.updateUser(updateData)
        toast.success(`User ${formData.firstName} ${formData.lastName} updated successfully!`)
      } else {
        const createData: CreateUserRequest = {
          username: formData.email, // Use email as username
          ...formData
        }
        await userService.createUser(createData)
        toast.success(`User ${formData.firstName} ${formData.lastName} created successfully!`)
      }
      onSuccess()
    } catch (error) {
      console.error('Failed to save user:', error)
      const errorMessage = isEditing ? 'Failed to update user. Please try again.' : 'Failed to create user. Please try again.'
      toast.error(errorMessage)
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

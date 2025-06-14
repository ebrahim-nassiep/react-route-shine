import { useState, useEffect } from 'react'
import type { User, UserCreateRequest, UserUpdateRequest } from '@/services/userService'
import { userService } from '@/services/userService'
import { useToast } from '@/context/ToastContext'

interface UseUserFormProps {
  user?: User | null
  onSuccess: () => void
}

interface UserFormData {
  username: string
  email: string
  firstName: string
  lastName: string
  phoneNumber: string
  roles: number[]
  password: string
  confirmPassword: string
}

const initialFormData: UserFormData = {
  username: '',
  email: '',
  firstName: '',
  lastName: '',
  phoneNumber: '',
  roles: [],
  password: '',
  confirmPassword: ''
}

export function useUserForm({ user, onSuccess }: UseUserFormProps) {
  const [formData, setFormData] = useState<UserFormData>(initialFormData)
  const [loading, setLoading] = useState(false)
  const toast = useToast()

  const isEditing = !!user

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || '',
        email: user.email || '',
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        phoneNumber: user.phoneNumber || '',
        roles: user.roles?.map(r => r.id) || [],
        password: '',
        confirmPassword: ''
      })
    } else {
      setFormData(initialFormData)
    }
  }, [user])

  const handleInputChange = (field: string, value: string | number[]) => {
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
        const updateData: UserUpdateRequest = {
          email: formData.email,
          firstName: formData.firstName,
          lastName: formData.lastName,
          phoneNumber: formData.phoneNumber,
          roles: formData.roles
        }
        await userService.updateUser(user!.id, updateData)
        toast.success(`User ${formData.firstName} ${formData.lastName} updated successfully!`)
      } else {
        const createData: UserCreateRequest = {
          username: formData.username,
          email: formData.email,
          firstName: formData.firstName,
          lastName: formData.lastName,
          phoneNumber: formData.phoneNumber,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
          roles: formData.roles
        }
        await userService.createUser(createData)
        toast.success(`User ${formData.firstName} ${formData.lastName} created successfully!`)
      }
      onSuccess()
    } catch (error) {
      console.error('Form submission error:', error)
      toast.error('Failed to save user. Please try again.')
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
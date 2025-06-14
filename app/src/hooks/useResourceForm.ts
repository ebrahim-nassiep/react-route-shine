import { useState, useEffect } from 'react'
import type { Resource } from '@/types/resource'
import { resourceService } from '@/services/resourceService'
import { useToast } from '@/context/ToastContext'

interface UseResourceFormProps {
  resource?: Resource | null
  onSuccess: () => void
}

interface ResourceFormData {
  name: string
  type: 'VEHICLE' | 'EQUIPMENT' | 'FACILITY' | 'OTHER'
  description: string
  capacity: string
  location: string
  status: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE' | 'RETIRED'
  purchaseDate: string
  purchasePrice: string
  currentValue: string
  maintenanceSchedule: string
  lastMaintenanceDate: string
  assignedTo: string
  notes: string
}

export function useResourceForm({ resource, onSuccess }: UseResourceFormProps) {
  const toast = useToast()
  const [loading, setLoading] = useState(false)
  const isEditing = !!resource

  const [formData, setFormData] = useState<ResourceFormData>({
    name: '',
    type: 'VEHICLE',
    description: '',
    capacity: '',
    location: '',
    status: 'AVAILABLE',
    purchaseDate: '',
    purchasePrice: '',
    currentValue: '',
    maintenanceSchedule: '',
    lastMaintenanceDate: '',
    assignedTo: '',
    notes: ''
  })

  useEffect(() => {
    if (resource) {
      setFormData({
        name: resource.name || '',
        type: resource.type || 'VEHICLE',
        description: resource.description || '',
        capacity: resource.capacity?.toString() || '',
        location: resource.location || '',
        status: resource.status || 'AVAILABLE',
        purchaseDate: resource.purchaseDate || '',
        purchasePrice: resource.purchasePrice?.toString() || '',
        currentValue: resource.currentValue?.toString() || '',
        maintenanceSchedule: resource.maintenanceSchedule || '',
        lastMaintenanceDate: resource.lastMaintenanceDate || '',
        assignedTo: resource.assignedTo || '',
        notes: resource.notes || ''
      })
    }
  }, [resource])

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Prepare data for submission
      const submitData = {
        name: formData.name,
        type: formData.type,
        description: formData.description || undefined,
        capacity: formData.capacity ? parseInt(formData.capacity) : undefined,
        location: formData.location || undefined,
        status: formData.status,
        purchaseDate: formData.purchaseDate || undefined,
        purchasePrice: formData.purchasePrice ? parseFloat(formData.purchasePrice) : undefined,
        currentValue: formData.currentValue ? parseFloat(formData.currentValue) : undefined,
        maintenanceSchedule: formData.maintenanceSchedule || undefined,
        lastMaintenanceDate: formData.lastMaintenanceDate || undefined,
        assignedTo: formData.assignedTo || undefined,
        notes: formData.notes || undefined
      }

      if (isEditing && resource) {
        await resourceService.updateResource({
          id: resource.id,
          ...submitData
        })
        toast.success('Resource updated successfully')
      } else {
        await resourceService.createResource(submitData)
        toast.success('Resource created successfully')
      }

      onSuccess()
    } catch (error) {
      console.error('Failed to save resource:', error)
      toast.error(isEditing ? 'Failed to update resource' : 'Failed to create resource')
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
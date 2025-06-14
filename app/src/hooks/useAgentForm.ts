import { useState, useEffect } from 'react'
import type { Agent, CreateAgentRequest, UpdateAgentRequest } from '@/types/agent'
import type { Partner } from '@/types/partner'
import { agentService } from '@/services/agentService'
import { partnerService } from '@/services/partnerService'
import { useToast } from '@/context/ToastContext'

interface UseAgentFormProps {
  agent?: Agent | null
  onSuccess: () => void
}

interface AgentFormData {
  agentName: string
  firstName: string
  surname: string
  email: string
  contactNumber: string
  partnerId: string
  status: 'ACTIVE' | 'INACTIVE' | 'PENDING'
}

const initialFormData: AgentFormData = {
  agentName: '',
  firstName: '',
  surname: '',
  email: '',
  contactNumber: '',
  partnerId: '',
  status: 'ACTIVE'
}

export function useAgentForm({ agent, onSuccess }: UseAgentFormProps) {
  const [formData, setFormData] = useState<AgentFormData>(initialFormData)
  const [partners, setPartners] = useState<Partner[]>([])
  const [loading, setLoading] = useState(false)
  const [loadingPartners, setLoadingPartners] = useState(true)
  const toast = useToast()

  const isEditing = !!agent

  useEffect(() => {
    const loadPartners = async () => {
      try {
        setLoadingPartners(true)
        const data = await partnerService.getAllPartners()
        setPartners(data.filter(p => p.status === 'ACTIVE'))
      } catch (error) {
        toast.error('Failed to load partners')
        console.error('Error loading partners:', error)
      } finally {
        setLoadingPartners(false)
      }
    }
    
    loadPartners()
    
    if (agent) {
      setFormData({
        agentName: agent.agentName || '',
        firstName: agent.firstName || '',
        surname: agent.surname || '',
        email: agent.email || '',
        contactNumber: agent.contactNumber || '',
        partnerId: agent.partnerId || '',
        status: agent.status || 'ACTIVE'
      })
    } else {
      setFormData(initialFormData)
    }
  }, [agent, toast])

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const validateForm = (): boolean => {
    if (!formData.agentName || !formData.firstName || !formData.surname || !formData.email || !formData.partnerId) {
      toast.error('Please fill in all required fields')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    try {
      setLoading(true)
      
      if (isEditing) {
        const updateData: UpdateAgentRequest = {
          id: agent!.id,
          ...formData
        }
        await agentService.updateAgent(updateData)
        toast.success(`Agent ${formData.agentName} updated successfully!`)
      } else {
        const createData: CreateAgentRequest = {
          ...formData
        }
        await agentService.createAgent(createData)
        toast.success(`Agent ${formData.agentName} created successfully!`)
      }
      
      onSuccess()
    } catch (error) {
      console.error('Failed to save agent:', error)
      const errorMessage = isEditing ? 'Failed to update agent. Please try again.' : 'Failed to create agent. Please try again.'
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return {
    formData,
    partners,
    loading,
    loadingPartners,
    isEditing,
    handleInputChange,
    handleSubmit
  }
}

import api from './api';

export interface PartnerRegistrationData {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  businessType: string;
  description: string;
  website?: string;
  businessLicensePath?: string;
  insuranceCertificatePath?: string;
}

export interface PartnerRegistrationResponse {
  id: number;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  website?: string;
  businessType: string;
  description: string;
  address: string;
  city: string;
  country: string;
  businessLicensePath?: string;
  insuranceCertificatePath?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'UNDER_REVIEW';
  reviewNotes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  partnerId?: number;
  createdAt: string;
  updatedAt: string;
}

export interface PartnerRegistrationStats {
  pending: number;
  approved: number;
  rejected: number;
  underReview: number;
  total: number;
}

export const partnerRegistrationService = {
  async submitRegistration(data: PartnerRegistrationData): Promise<PartnerRegistrationResponse> {
    const response = await api.post('/partner-registrations/submit', data);
    return response.data;
  },

  async getAllRegistrations(): Promise<PartnerRegistrationResponse[]> {
    const response = await api.get('/partner-registrations');
    return response.data;
  },

  async getRegistrationById(id: number): Promise<PartnerRegistrationResponse> {
    const response = await api.get(`/partner-registrations/${id}`);
    return response.data;
  },

  async getRegistrationsByStatus(status: string): Promise<PartnerRegistrationResponse[]> {
    const response = await api.get(`/partner-registrations/status/${status.toLowerCase()}`);
    return response.data;
  },

  async updateRegistrationStatus(
    id: number, 
    status: string, 
    reviewNotes?: string, 
    reviewedBy?: string
  ): Promise<PartnerRegistrationResponse> {
    const response = await api.put(`/partner-registrations/${id}/status`, {
      status: status.toUpperCase(),
      reviewNotes,
      reviewedBy
    });
    return response.data;
  },

  async approveRegistration(id: number, reviewedBy: string): Promise<PartnerRegistrationResponse> {
    const response = await api.put(`/partner-registrations/${id}/approve`, {
      reviewedBy
    });
    return response.data;
  },

  async rejectRegistration(
    id: number, 
    reviewNotes: string, 
    reviewedBy: string
  ): Promise<PartnerRegistrationResponse> {
    const response = await api.put(`/partner-registrations/${id}/reject`, {
      reviewNotes,
      reviewedBy
    });
    return response.data;
  },

  async deleteRegistration(id: number): Promise<void> {
    await api.delete(`/partner-registrations/${id}`);
  },

  async searchRegistrations(params: {
    email?: string;
    companyName?: string;
    country?: string;
    businessType?: string;
  }): Promise<PartnerRegistrationResponse[]> {
    const response = await api.get('/partner-registrations/search', { params });
    return response.data;
  },

  async getRegistrationsByDateRange(
    startDate: string, 
    endDate: string
  ): Promise<PartnerRegistrationResponse[]> {
    const response = await api.get('/partner-registrations/date-range', {
      params: { startDate, endDate }
    });
    return response.data;
  },

  async getRegistrationCountByStatus(status: string): Promise<{ count: number }> {
    const response = await api.get(`/partner-registrations/stats/count/${status.toLowerCase()}`);
    return response.data;
  },

  async checkEmailExists(email: string): Promise<{ exists: boolean }> {
    const response = await api.get('/partner-registrations/email-exists', {
      params: { email }
    });
    return response.data;
  },

  async getRegistrationStats(): Promise<PartnerRegistrationStats> {
    const response = await api.get('/partner-registrations/stats/overview');
    return response.data;
  }
};
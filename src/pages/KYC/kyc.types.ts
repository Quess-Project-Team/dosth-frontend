export type KycStatus = 'Pending' | 'Approved' | 'Rejected'

export interface KycApplication {
  id: string
  helperId: string
  helperName: string
  email: string
  phone: string
  documentType: string
  submittedDate: string
  status: KycStatus
  documentUrl?: string
  documentId?: string
}

export type KycFilterStatus = 'All' | KycStatus
export type KycStatusFilter = KycFilterStatus

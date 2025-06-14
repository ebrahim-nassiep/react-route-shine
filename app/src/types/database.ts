export interface Database {
  public: {
    Tables: {
      partners: {
        Row: {
          id: string
          partner_name: string
          sector: string | null
          country: string | null
          city: string | null
          active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          partner_name: string
          sector?: string | null
          country?: string | null
          city?: string | null
          active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          partner_name?: string
          sector?: string | null
          country?: string | null
          city?: string | null
          active?: boolean
          created_at?: string
        }
      }
      partner_users: {
        Row: {
          id: string
          partner_id: string
          role: string
          first_name: string | null
          surname: string | null
          email: string
          contact_number: string | null
          active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          partner_id: string
          role: string
          first_name?: string | null
          surname?: string | null
          email: string
          contact_number?: string | null
          active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          partner_id?: string
          role?: string
          first_name?: string | null
          surname?: string | null
          email?: string
          contact_number?: string | null
          active?: boolean
          created_at?: string
        }
      }
      bookings: {
        Row: {
          id: string
          booking_reference: string
          partner_id: string
          partner_user_id: string
          partner_reference: string
          agent_id: string
          first_name: string
          surname: string
          email: string
          country_of_origin: string
          number_of_adults: number
          number_of_children: number
          total_cost: number | null
          status: "pending" | "confirmed" | "cancelled"
          service_date: string
          created_at: string
          waybill_instructions: string | null
          assigned_resources: {
            field_staff_id: string
            vehicle_id: string
            trailer_id?: string
            equipment_id?: string
          } | null
        }
        Insert: {
          id?: string
          booking_reference: string
          partner_id: string
          partner_user_id: string
          partner_reference: string
          agent_id: string
          first_name: string
          surname: string
          email: string
          country_of_origin: string
          number_of_adults: number
          number_of_children: number
          total_cost?: number | null
          status?: "pending" | "confirmed" | "cancelled"
          service_date: string
          created_at?: string
          waybill_instructions?: string | null
          assigned_resources?: {
            field_staff_id: string
            vehicle_id: string
            trailer_id?: string
            equipment_id?: string
          } | null
        }
        Update: {
          id?: string
          booking_reference?: string
          partner_id?: string
          partner_user_id?: string
          partner_reference?: string
          agent_id?: string
          first_name?: string
          surname?: string
          email?: string
          country_of_origin?: string
          number_of_adults?: number
          number_of_children?: number
          total_cost?: number | null
          status?: "pending" | "confirmed" | "cancelled"
          service_date?: string
          waybill_instructions?: string | null
          assigned_resources?: {
            field_staff_id: string
            vehicle_id: string
            trailer_id?: string
            equipment_id?: string
          } | null
        }
      }
      services: {
        Row: {
          id: string
          supplier_id: string
          name: string
          product_category: string
          product_subcategory: string
          free_sell_hours: number
          vat_percentage: number
          payment_process: string
          date_bands: any
          currency: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          supplier_id: string
          name: string
          product_category: string
          product_subcategory: string
          free_sell_hours: number
          vat_percentage: number
          payment_process: string
          date_bands: any
          currency: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          supplier_id?: string
          name?: string
          product_category?: string
          product_subcategory?: string
          free_sell_hours?: number
          vat_percentage?: number
          payment_process?: string
          date_bands?: any
          currency?: string
          updated_at?: string
        }
      }
    }
  }
}

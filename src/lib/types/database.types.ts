// Generated types for Supabase Database (partial, generated via MCP)
// DO NOT EDIT MANUALLY — regenerate via `npm run db:types` when schema changes.

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      appointments: {
        Row: {
          id: string;
          clinic_id: string | null;
          client_id: string | null;
          service_id: string | null;
          employee_id: string | null;
          room_id: string | null;
          start_time: string;
          end_time: string;
          status: string | null;
          notes: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          clinic_id?: string | null;
          client_id?: string | null;
          service_id?: string | null;
          employee_id?: string | null;
          room_id?: string | null;
          start_time: string;
          end_time: string;
          status?: string | null;
          notes?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          clinic_id?: string | null;
          client_id?: string | null;
          service_id?: string | null;
          employee_id?: string | null;
          room_id?: string | null;
          start_time?: string;
          end_time?: string;
          status?: string | null;
          notes?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "appointments_client_id_fkey";
            columns: ["client_id"];
            referencedRelation: "clients";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appointments_clinic_id_fkey";
            columns: ["clinic_id"];
            referencedRelation: "clinics";
            referencedColumns: ["id"];
          }
        ];
      };

      clinics: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          phone: string | null;
          email: string | null;
          address: string | null;
          working_hours_start: string | null;
          working_hours_end: string | null;
          is_active: boolean | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          phone?: string | null;
          email?: string | null;
          address?: string | null;
          working_hours_start?: string | null;
          working_hours_end?: string | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          phone?: string | null;
          email?: string | null;
          address?: string | null;
          working_hours_start?: string | null;
          working_hours_end?: string | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "clinics_pkey";
            columns: ["id"];
            referencedRelation: "clinics";
            referencedColumns: ["id"];
          }
        ];
      };

      user_profiles: {
        Row: {
          id: string;
          clinic_id: string;
          first_name: string | null;
          last_name: string | null;
          role: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id: string;
          clinic_id: string;
          first_name?: string | null;
          last_name?: string | null;
          role?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          clinic_id?: string;
          first_name?: string | null;
          last_name?: string | null;
          role?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "user_profiles_id_fkey";
            columns: ["id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          }
        ];
      };

      service_categories: {
        Row: {
          id: string;
          clinic_id: string;
          name: string;
          description: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          clinic_id: string;
          name: string;
          description?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          clinic_id?: string;
          name?: string;
          description?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "service_categories_clinic_id_fkey";
            columns: ["clinic_id"];
            referencedRelation: "clinics";
            referencedColumns: ["id"];
          }
        ];
      };

      services: {
        Row: {
          id: string;
          clinic_id: string;
          category_id: string | null;
          name: string;
          duration_minutes: number;
          price: number;
          is_active: boolean | null;
          description: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          clinic_id: string;
          category_id?: string | null;
          name: string;
          duration_minutes: number;
          price: number;
          is_active?: boolean | null;
          description?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          clinic_id?: string;
          category_id?: string | null;
          name?: string;
          duration_minutes?: number;
          price?: number;
          is_active?: boolean | null;
          description?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "services_category_id_fkey";
            columns: ["category_id"];
            referencedRelation: "service_categories";
            referencedColumns: ["id"];
          }
        ];
      };

      employees: {
        Row: {
          id: string;
          clinic_id: string;
          name: string;
          email: string | null;
          phone: string | null;
          specialty: string | null;
          is_active: boolean | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          clinic_id: string;
          name: string;
          email?: string | null;
          phone?: string | null;
          specialty?: string | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          clinic_id?: string;
          name?: string;
          email?: string | null;
          phone?: string | null;
          specialty?: string | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "employees_clinic_id_fkey";
            columns: ["clinic_id"];
            referencedRelation: "clinics";
            referencedColumns: ["id"];
          }
        ];
      };

      employee_services: {
        Row: {
          employee_id: string;
          service_id: string;
        };
        Insert: {
          employee_id: string;
          service_id: string;
        };
        Update: {
          employee_id?: string;
          service_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "employee_services_employee_id_fkey";
            columns: ["employee_id"];
            referencedRelation: "employees";
            referencedColumns: ["id"];
          }
        ];
      };

      rooms: {
        Row: {
          id: string;
          clinic_id: string;
          name: string;
          type: string;
          capacity: number | null;
          is_active: boolean | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          clinic_id: string;
          name: string;
          type: string;
          capacity?: number | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          clinic_id?: string;
          name?: string;
          type?: string;
          capacity?: number | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "rooms_clinic_id_fkey";
            columns: ["clinic_id"];
            referencedRelation: "clinics";
            referencedColumns: ["id"];
          }
        ];
      };

      clients: {
        Row: {
          id: string;
          clinic_id: string;
          name: string;
          email: string | null;
          phone: string | null;
          notes: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          clinic_id: string;
          name: string;
          email?: string | null;
          phone?: string | null;
          notes?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          clinic_id?: string;
          name?: string;
          email?: string | null;
          phone?: string | null;
          notes?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "clients_clinic_id_fkey";
            columns: ["clinic_id"];
            referencedRelation: "clinics";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: {
      [_: string]: any;
    };
    Functions: {
      [_: string]: {
        Args: any[];
        Returns: any;
      };
    };
    Enums: {
      [_: string]: string[];
    };
  };
}

export type JsonValue = Json;

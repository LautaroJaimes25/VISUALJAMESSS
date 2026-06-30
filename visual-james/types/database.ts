export type Database = {
  public: {
    Tables: {
      agencies: {
        Row: { id: string; name: string; slug: string; created_at: string };
        Insert: { id?: string; name: string; slug: string; created_at?: string };
        Update: { id?: string; name?: string; slug?: string; created_at?: string };
      };
      profiles: {
        Row: {
          id: string;
          agency_id: string;
          full_name: string | null;
          role: "owner" | "editor" | "client";
          avatar_url: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          agency_id: string;
          full_name?: string | null;
          role?: "owner" | "editor" | "client";
          avatar_url?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
      clients: {
        Row: {
          id: string;
          agency_id: string;
          name: string;
          email: string | null;
          phone: string | null;
          instagram_handle: string | null;
          status: "active" | "paused" | "churned";
          monthly_fee: number | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          agency_id: string;
          name: string;
          email?: string | null;
          phone?: string | null;
          instagram_handle?: string | null;
          status?: "active" | "paused" | "churned";
          monthly_fee?: number | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["clients"]["Insert"]>;
      };
      projects: {
        Row: {
          id: string;
          agency_id: string;
          client_id: string;
          title: string;
          type: "short" | "long";
          status: "pending" | "in_progress" | "review" | "approved" | "delivered";
          due_date: string | null;
          revision_count: number;
          max_revisions: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          agency_id: string;
          client_id: string;
          title: string;
          type?: "short" | "long";
          status?: "pending" | "in_progress" | "review" | "approved" | "delivered";
          due_date?: string | null;
          revision_count?: number;
          max_revisions?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["projects"]["Insert"]>;
      };
      invoices: {
        Row: {
          id: string;
          agency_id: string;
          client_id: string;
          amount: number;
          status: "pending" | "paid" | "overdue";
          due_date: string;
          paid_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          agency_id: string;
          client_id: string;
          amount: number;
          status?: "pending" | "paid" | "overdue";
          due_date: string;
          paid_at?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["invoices"]["Insert"]>;
      };
      calendar_events: {
        Row: {
          id: string;
          agency_id: string;
          client_id: string | null;
          title: string;
          starts_at: string;
          ends_at: string | null;
          type: "meeting" | "deadline" | "recording";
          created_at: string;
        };
        Insert: {
          id?: string;
          agency_id: string;
          client_id?: string | null;
          title: string;
          starts_at: string;
          ends_at?: string | null;
          type?: "meeting" | "deadline" | "recording";
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["calendar_events"]["Insert"]>;
      };
    };
  };
};

export type Client = Database["public"]["Tables"]["clients"]["Row"];
export type Project = Database["public"]["Tables"]["projects"]["Row"];
export type Invoice = Database["public"]["Tables"]["invoices"]["Row"];
export type CalendarEvent = Database["public"]["Tables"]["calendar_events"]["Row"];
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];

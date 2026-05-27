export type JobCategory =
  | "central"
  | "state"
  | "railway"
  | "banking"
  | "ssc"
  | "police"
  | "teaching"
  | "psu"
  | "other";

export type Qualification = "10th" | "12th" | "graduate" | "postgraduate" | "any";

export interface Job {
  id: string;
  title: string;
  slug: string;
  department: string;
  category: JobCategory;
  state: string | null;
  total_vacancies: number;
  qualification: Qualification;
  age_min: number;
  age_max: number;
  pay_scale: string;
  application_fee: string;
  notification_date: string;
  apply_start_date: string;
  apply_end_date: string;
  exam_date: string | null;
  result_date: string | null;
  admit_card_date: string | null;
  official_website: string;
  apply_link: string;
  notification_pdf: string | null;
  description: string;
  eligibility_details: string;
  how_to_apply: string;
  is_active: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at?: string;
}

export interface ExamCalendarEvent {
  id: string;
  job_id: string;
  exam_name: string;
  exam_date: string;
  admit_card_link: string | null;
  result_link: string | null;
  category: JobCategory;
  job_title?: string;
}

export interface Subscriber {
  id: string;
  email: string;
  categories: JobCategory[];
  is_active: boolean;
  created_at: string;
}

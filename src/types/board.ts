import type { User } from "./user";

// Member of a board
export interface BoardMember {
  user_id: string;
  name: string;
  role: "admin" | "member" | "viewer";
  invited_at: string;
}

// Checklist item
export interface ChecklistItem {
  content: string;
  is_completed: "yes" | "no";
  position: number;
}

// Checklist
export interface Checklist {
  title: string;
  items: ChecklistItem[];
}

// Attachment
export interface Attachment {
  file_url: string;
  file_name: string;
  uploaded_by: User;
  uploaded_at: string;
}

// Comment
export interface Comment {
  _id: string;
  comment_id: string;
  user: User;
  content: string;
  created_at: string;
}

// Label
export interface Label {
  name: string;
  color: string;
}

// Card
export interface Card {
  _id: string;
  card_id: string;
  title: string;
  description: string;
  due_date: string;
  due_completed: "yes" | "no";
  position: number;
  created_by: string;
  members: User[];
  labels: Label[];
  comments: Comment[];
  attachments: Attachment[];
  checklists: Checklist[];
  created_at: string;
  updated_at: string;
}

// List
export interface ListCard {
  _id: string;
  list_id: string;
  title: string;
  position: number;
  cards: Card[];
}

// Activity log
export interface Activity {
  action_type: string;
  description: string;
  created_at: string;
}

// Notification
export interface Notification {
  user_id: string;
  content: string;
  is_read: "yes" | "no";
  created_at: string;
}

// Automation Rule
export interface AutomationRule {
  trigger_event: string;
  action_type: string;
  conditions: any;
  created_by: string;
}

// Integration
export interface Integration {
  service_name: string;
  config_json: any;
  created_at: string;
}

// Permission
export interface Permission {
  user_id: string;
  can_edit: "yes" | "no";
  can_comment: "yes" | "no";
  can_invite: "yes" | "no";
}

// Analytics Snapshot
export interface AnalyticsSnapshot {
  total_cards: number;
  completed_cards: number;
  active_members: number;
  snapshot_date: string;
}

// Main Board
export interface Board {
  id: string;
  name: string;
  position: number;
  project_id: string;
  created_at: string;
  updated_at: string;
}

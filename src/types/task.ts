export interface Task {
    id: string;
    card_id: number;
    name: string;
    is_completed: boolean;
    created_at: string;
    updated_at: string;
    position: number;
}
export interface Action {
    id: string;
    card_id: string;
    user_id: string;
    type: string;
    data: Record<string, any>;
    created_at: string;
    updated_at: string;
}
import React from "react";
import Box from "@mui/material/Box";
import Input from "@mui/material/Input";
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from "@mui/icons-material/Add";
import Button from "@mui/material/Button";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import ListCardComponent from "./listCard";
import type { Card } from "../../../types/card";
import type { List } from "../../../types/list";
import { Draggable, Droppable } from "@hello-pangea/dnd";
import { useCardStore } from "../../../store/card";

interface ColumnProps {
    list: List;
    cards: Card[];
}

const ListColumn = ({ list, cards }: ColumnProps) => {
    const [focusedId, setFocusedId] = React.useState<string | null>(null);
    const [addCardState, setAddCardState] = React.useState<string | null>(null);
    const [newCard, setNewCard] = React.useState<string>("");

    const handleAddCard = async () => {
        // console.log(`Adding card "${newCard}" to list ${list.id}`);
        // TODO: Gọi API để thêm card mới
        const rs = await useCardStore.getState().addCard({ "name": newCard, "board_id": list.board_id, "list_id": list.id, "creator_user_id": "1597671482354304001" });
        setNewCard("");
        setAddCardState(null);
        if (rs == true) {
            useCardStore.getState().getList();
        }
    }

    return (
        <Droppable droppableId={`list-${list.id}`} type="CARD">
            {
                (provided) => (
                    <div ref={provided.innerRef} {...provided.droppableProps}>
                        <Box
                            sx={{
                                margin: "10px 10px 0px 0px",
                                width: "272px",
                                borderRadius: "4px",
                                backgroundColor: "#d8d8d8ff",
                                color: "#17394d",
                                alignSelf: "flex-start",
                                flexShrink: 0,
                            }}
                        >
                            {/* Phần tiêu đề cột */}
                            <Box
                                sx={{
                                    width: "100%",
                                    display: "flex",
                                    padding: "5px",
                                    "&:hover": {
                                        pointer: "cursor",
                                    },
                                    "&:hover .hover-icon-board": { opacity: 1 },
                                }}
                            >
                                <Input
                                    disableUnderline
                                    onFocus={() => setFocusedId(list.id.toString())}
                                    onBlur={() => setFocusedId(null)}
                                    sx={{
                                        paddingLeft: "10px",
                                        backgroundColor: focusedId === list.id.toString() ? "white" : "transparent",
                                        width: "100%",
                                        fontSize: "14px",
                                        fontWeight: 600,
                                        borderRadius: "6px",
                                    }}
                                    value={list.name}
                                />
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        padding: "5px",
                                        marginLeft: "5px",
                                        "&:hover": {
                                            backgroundColor: "#EEEEEE",
                                            borderRadius: "6px"
                                        }
                                    }}>
                                    <EditIcon className="hover-icon-board" sx={{ fontSize: "16px", opacity: 0, cursor: 'pointer' }} />

                                </Box>
                            </Box>
                            {/* Danh sách card trong cột */}
                            {cards.map((card, cardIndex) => (
                                <Draggable key={card.id} draggableId={`card-${card.id}`} index={cardIndex}>
                                    {(provided, snapshot) => (
                                        <div
                                            ref={provided.innerRef}
                                            {...provided.draggableProps}
                                            {...provided.dragHandleProps}
                                            style={{
                                                ...provided.draggableProps.style,
                                            }}
                                        >
                                            <ListCardComponent key={card.id} card={card} />
                                        </div>
                                    )}
                                </Draggable>
                            ))}
                            {/* Phần thêm card mới */}
                            <Box sx={{ width: 272, padding: "5px" }}>
                                {addCardState === list.id.toString() ? (
                                    <ClickAwayListener onClickAway={() => setAddCardState(null)}>
                                        <Box>
                                            <Input
                                                autoFocus
                                                disableUnderline
                                                multiline
                                                minRows={3}
                                                sx={{
                                                    backgroundColor: "white",
                                                    width: "100%",
                                                    fontSize: "14px",
                                                    borderRadius: "6px",
                                                    marginBottom: "5px",
                                                    padding: "5px"
                                                }}
                                                placeholder="Enter card title..."
                                                value={newCard}
                                                onChange={(e) => setNewCard(e.target.value)}
                                            />
                                            <Button variant="contained" color="success" size="small" onClick={handleAddCard}>
                                                Add card
                                            </Button>
                                        </Box>
                                    </ClickAwayListener>
                                ) : (
                                    <Button
                                        fullWidth
                                        onClick={() => setAddCardState(list.id.toString())}
                                        sx={{ justifyContent: "start", textTransform: "none", color: 'grey' }}
                                    >
                                        <AddIcon />
                                        Add a card
                                    </Button>
                                )}
                            </Box>
                        </Box>
                    </div>
                )
            }
        </Droppable>


    );
}

export default ListColumn;
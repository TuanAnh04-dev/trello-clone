
import Box from "@mui/material/Box";
import ListColumn from "./litsColumn";
import { useListStore } from "../../../store/list";
import { useCardStore } from "../../../store/card";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { List } from "../../../types/list";
import type { Card } from "../../../types/card";
import { DragDropContext, Draggable, Droppable, type DropResult } from "@hello-pangea/dnd";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import Input from "@mui/material/Input";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import { toast } from "react-toastify";
import { useBoardStore } from "../../../store/board";
import { useUserStore } from "../../../store/user";

interface detailBoardProps {
    ListOfBoard: List[];
}

const DetailBoard = ({ ListOfBoard }: detailBoardProps) => {
    const { c_id } = useParams();
    const allLists = ListOfBoard;
    const allCards = useCardStore((state) => state.listCard);
    const [boardLists, setBoardLists] = useState<List[]>([]);
    const [boardCards, setBoardCards] = useState<Card[]>([]);
    const [newList, setNewList] = useState<String | null>(null);
    const [listAddState, setListAddState] = useState<boolean>(false);
    const member = useBoardStore.getState().memberOfBoard;
    useEffect(() => {
        // Lấy dữ liệu lần đầu
        useListStore.getState().getList();
        useCardStore.getState().getList();
        useUserStore.getState().getUserByListId(member!);
    }, []);
    useEffect(() => {
        // Lọc danh sách và card thuộc về board hiện tại
        if (c_id) {
            const filteredLists = allLists
                .filter(list => list && list.board_id?.toString() === c_id)
                .sort((a, b) => (a?.position ?? 0) - (b?.position ?? 0));
            const filteredCards = allCards.filter(card => card.board_id.toString() === c_id);
            // Sắp xếp danh sách theo position
            filteredLists.sort((a, b) => a.position - b.position);
            setBoardLists(filteredLists);
            setBoardCards(filteredCards);
        }
    }, [c_id, allLists, allCards]);

    const handleDragEnd = (result: DropResult) => {
        const { source, destination, type } = result;
        if (!destination) return;

        //Xử lý kéo cột
        if (type === "COLUMN") {
            const newLists = Array.from(boardLists);
            const [moved] = newLists.splice(source.index, 1);
            newLists.splice(destination.index, 0, moved);
            let newPos: number;
            if (destination.index === 0) {
                newPos = newLists[1] ? newLists[1].position / 2 : 35565;
            } else if (destination.index === newLists.length - 1) {
                newPos = newLists[destination.index].position + 35565;
            } else {
                newPos = (newLists[destination.index + 1].position + newLists[destination.index - 1].position) / 2;
            }
            setBoardLists(newLists);
            const rs = useListStore.getState().editList({ position: newPos }, moved.id.toString());
            return;
        }
        //Xử lý kéo card
        if (type === "CARD") {
            const sourceListId = (source.droppableId.replace("list-", ""));
            const destListId = (destination.droppableId.replace("list-", ""));

            const newCards = Array.from(boardCards);

            // Tìm card đang kéo
            const cardIndex = newCards.findIndex(
                (c) => c.id === result.draggableId.replace("card-", "")
            );
            const [movedCard] = newCards.splice(cardIndex, 1);

            // Cập nhật list_id nếu sang list khác
            movedCard.list_id = destListId;

            // Tìm tất cả card trong list đích (sau khi đã remove movedCard)
            const destCards = newCards.filter((c) => c.list_id === destListId);

            // Chèn card vào đúng vị trí trong destCards
            destCards.splice(destination.index, 0, movedCard);



            // // Gán lại position mới cho toàn bộ card trong list đích
            // destCards.forEach((c, index) => {
            //     if (c.id === movedCard.id) {
            //         if (index === 0 && destCards.length === 1) {
            //             //Đầu trong list
            //             c.position = 35565;
            //         }
            //         if (index === 0 && destCards.length === 2) {
            //             c.position = destCards[index - 1].position / 2;
            //         }
            //         if (index === destCards.length - 1) {
            //             //Cuối trong list
            //             console.log('===========================================================================');
            //             console.log('index: ', index);
            //             console.log('Card: ', c);
            //             console.log('Des card: ', destCards[index - 1]);
            //             c.position = destCards[index - 1] && destCards[index - 1].position + 35565;
            //         } else {
            //             c.position = (destCards[index - 1].position + destCards[index + 1].position) / 2;
            //         }
            //         //Giữa 2 card trong list
            //         const rs = useCardStore.getState().editCard({ position: c.position }, c.id.toString());
            //     }
            // });
            // console.log("movedCard: ", movedCard);


            // ✅ Xác định vị trí mới cho movedCard
            let newPos: number;

            if (destCards.length === 1) {
                // duy nhất trong list
                newPos = 35565;
            } else if (destination.index === 0) {
                // đầu list
                newPos = destCards[1].position / 2;
            } else if (destination.index === destCards.length - 1) {
                // cuối list
                const prev = destCards[destination.index - 1];
                newPos = prev.position + 35565;
            } else {
                // giữa 2 phần tử
                const prev = destCards[destination.index - 1];
                const next = destCards[destination.index + 1];
                newPos = (prev.position + next.position) / 2;
            }

            movedCard.position = newPos;

            // ✅ Cập nhật backend (chỉ card được kéo)
            useCardStore.getState().editCard(
                { position: movedCard.position, list_id: movedCard.list_id },
                movedCard.id.toString()
            );

            // Rebuild lại newCards
            const merged = [
                ...newCards.filter((c) => c.list_id !== (destListId)),
                ...destCards,
            ];

            setBoardCards(merged);


        }
    }

    const handleAddList = async () => {
        await useListStore.getState().addList({
            board_id: c_id,
            name: newList,
            position: allLists[allLists.length - 1].position + 65535,
        });

        if (await useListStore.getState().getList()) {
            return true;
        }
        return false;
    }
    return (
        <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="board" direction="horizontal" type="COLUMN">
                {
                    (providers) =>
                    (
                        <div
                            ref={providers.innerRef} {...providers.droppableProps} style={{ display: "flex" }}
                        >
                            <Box
                                sx={{ display: "flex", gap: 0, marginLeft: "10px", }}
                            >
                                {boardLists.map((list, indexList) => {
                                    // Lọc ra các card thuộc về list hiện tại
                                    const cardsOfList = boardCards.filter(card => card.list_id.toString() === list.id);
                                    // Sắp xếp card theo position
                                    cardsOfList.sort((a, b) => a.position! - b.position!);
                                    return (

                                        list
                                            ? (
                                                <>
                                                    <Draggable
                                                        key={list.id}
                                                        draggableId={`list-${list.id}`}
                                                        index={indexList}
                                                    >
                                                        {(providers) => (
                                                            <div ref={providers.innerRef} {...providers.draggableProps} {...providers.dragHandleProps}>
                                                                <ListColumn
                                                                    list={list}
                                                                    cards={cardsOfList}
                                                                />
                                                            </div>
                                                        )}
                                                    </Draggable>

                                                </>
                                            )
                                            : null
                                    );
                                })}
                                <Box
                                    sx={{
                                        margin: "10px 10px 0px 0px",
                                        width: "272px",
                                        borderRadius: "4px",
                                        backgroundColor: listAddState ? "#d8d8d8ff" : "#4b4b4bff",
                                        color: "#17394d",
                                        alignSelf: "flex-start",
                                        flexShrink: 0,
                                    }}
                                >
                                    <Box sx={{ width: 272, padding: "5px" }}>
                                        {listAddState ? (
                                            <ClickAwayListener onClickAway={() => setListAddState(false)}>
                                                <Box>
                                                    <Input
                                                        autoFocus
                                                        disableUnderline
                                                        sx={{
                                                            backgroundColor: "white",
                                                            width: "100%",
                                                            fontSize: "14px",
                                                            borderRadius: "6px",
                                                            marginBottom: "5px",
                                                            padding: "5px"
                                                        }}
                                                        placeholder="Enter card title..."
                                                        value={newList}
                                                        onChange={
                                                            (e) => setNewList(e.target.value)

                                                        }
                                                    />
                                                    <Button variant="contained" color="success" size="small" onClick={async () => {
                                                        const rs = await handleAddList();
                                                        if (rs) {
                                                            setNewList('');
                                                        } else {
                                                            setNewList('');
                                                            toast.error('Không thể tạo mới');
                                                        }
                                                    }}>
                                                        Add List
                                                    </Button>
                                                </Box>
                                            </ClickAwayListener>
                                        ) : (
                                            <Button
                                                fullWidth
                                                onClick={() => {
                                                    setListAddState(true);
                                                }}
                                                sx={{
                                                    justifyContent: "start",
                                                    textTransform: "none",
                                                    color: 'grey',
                                                    height: '20px'
                                                }}
                                            >
                                                <AddIcon />
                                                Add a card
                                            </Button>
                                        )}
                                    </Box>
                                </Box>
                            </Box>
                        </div>
                    )
                }
            </Droppable>

        </DragDropContext>

    );
}
export default DetailBoard;
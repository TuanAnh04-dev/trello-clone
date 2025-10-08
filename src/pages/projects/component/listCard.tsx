import Box from "@mui/material/Box";
import EditIcon from '@mui/icons-material/Edit';
import type { Card } from "../../../types/card";
import { useState } from "react";
import CardDetail from "../../cards/detailCard";
import { useTaskStore } from "../../../store/task";
import { useActionStore } from "../../../store/action";

interface listCardProps {
    card: Card;
}

const ListCardComponent = ({ card }: listCardProps) => {
    const [modal, setModalState] = useState<boolean>(false);
    const handleClose = () => {
        setModalState(!modal);
    }
    return (
        <div >
            <Box
                key={card.id}
                onClick={async () => {
                    await useTaskStore.getState().getTaskByCardId(card.id);
                    await useActionStore.getState().getActionByCardId(card.id);
                    setModalState(true);
                }}
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    backgroundColor: "white",
                    margin: "5px",
                    marginTop: "8px",
                    padding: "2px",
                    paddingLeft: "10px",
                    borderRadius: "5px",
                    "&:hover": {
                        cursor: "pointer",
                    },
                    "&:hover .hover-card": {
                        opacity: "1 !important",
                    }
                }}
            >
                {card.name}
                <EditIcon
                    sx={{
                        fontSize: "24px",
                        color: "grey",
                        padding: "3px",
                        borderRadius: "5px",
                        "&:hover": {
                            backgroundColor: "#e6e6e6ff",
                        },
                        opacity: 0,
                    }}
                    className="hover-card"
                />
            </Box>
            {modal && <CardDetail modal={modal} setModal={handleClose} card={card} />}

        </div>


    );
}

export default ListCardComponent;
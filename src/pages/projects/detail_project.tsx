import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Box from "@mui/material/Box";
import { useListStore } from "../../store/list";
import { useCardStore } from "../../store/card";
import type { List } from "../../types/list";
import type { Card } from "../../types/card";
import Typography from "@mui/material/Typography";
import { useBoardStore } from "../../store/board";
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from "@mui/icons-material/Add";
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import DetailBoard from "./component/detailBoard";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';

const ProjectDetail = () => {
  const { id, c_id } = useParams(); // Chỉ cần c_id (board_id)

  const allLists = useListStore((state) => state.listList);
  const allCards: Card[] = useCardStore((state) => state.listCard);

  const [boardLists, setBoardLists] = useState<List[]>([]);
  const [boardCards, setBoardCards] = useState<Card[]>([]);
  const listBoard = useBoardStore((state) => state.listBoard);

  useEffect(() => {
    // Lấy dữ liệu lần đầu
    useListStore.getState().getList();
    useCardStore.getState().getList();
    useBoardStore.getState().getMemberOfBoard(c_id);
  }, []);

  const navigate = useNavigate();

  useEffect(() => {
    // Lọc danh sách và card thuộc về board hiện tại
    if (c_id) {
      const filteredLists = allLists.filter(list => list.board_id.toString() === c_id);
      const filteredCards = allCards.filter(card => card.board_id.toString() === c_id);

      // Sắp xếp danh sách theo position
      filteredLists.sort((a, b) => a.position - b.position);

      setBoardLists(filteredLists);
      setBoardCards(filteredCards);
    }
  }, [c_id, allLists, allCards]);

  const handleChangeBoard = (b_id: string) => {
    navigate(`/projects/${id}/b/${b_id}`);
  }


  return (
    <Box
      sx={{
        marginLeft: "10px",
        overflowX: "auto",
        height: 'calc(100vh - 50px)'
      }}
    >
      {/* List board bar */}
      <Box
        sx={{
          padding: "5px",
          backgroundColor: "transparent",
          display: "flex",
          justifyContent: "start",
          lineHeight: "1",
          alignItems: "center",
          overflowX: "hidden",
        }}
      >

        <Typography
          component={"div"}
          sx={{
            display: "flex",
            justifyContent: "start",
          }}
        >
          <Box
            component={'button'}
            onClick={() => {
              navigate(`/projects`);
            }}
            sx={{
              padding: "10px",
              color: "white",
              fontSize: "13px",
              fontWeight: 500,
              marginRight: '10px',
              ":hover": {
                backgroundColor: "#14171aff",
                borderRadius: "8px",
              },
            }}
          >
            <ArrowBackIosIcon style={{ fontSize: "14px" }} />
          </Box>
          {
            listBoard.map((board) => (
              <Box
                key={board.id}
                component={'button'}
                onClick={() => {
                  handleChangeBoard(board.id);
                }}
                sx={{
                  margin: "0px 5px 0px 5px",
                  padding: "10px",
                  color: "#bdbdbdff",
                  fontSize: "13px",
                  fontWeight: 500,
                  width: "100px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  backgroundColor: board.id == c_id ? "#14171aff" : "transparent",
                  "&:hover": {
                    backgroundColor: "#14171aff",
                    borderRadius: "8px",
                    cursor: 'pointer',
                  },
                  "&:hover .hover-icon": {
                    opacity: " 1 !important"
                  },
                }}
              >
                {board?.name}
                <EditIcon
                  className="hover-icon"
                  sx={{
                    fontSize: "15px", opacity: 0, "&:hover": {
                      color: "white",
                      cursor: "pointer",
                    }
                  }}
                />
              </Box>
            ))
          }
          <Typography
            sx={{
              padding: "10px",
              color: "white",
              fontSize: "13px",
              marginLeft: '10px',
              fontWeight: 500,
              ":hover": {
                backgroundColor: "#14171aff",
                // backgroundColor: "red",
                borderRadius: "8px",
              },
            }}
          >
            <AddIcon style={{ fontSize: "14px" }} />
          </Typography>

        </Typography>
      </Box >
      {/* Tool bar */}
      <Box
        sx={{
          padding: "10px",
          backgroundColor: "transparent",
          display: "flex",
          justifyContent: "start",
          lineHeight: "1",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            width: "36px",
            height: "36px",
            backgroundColor: "#7c7c7c6e",
            borderRadius: "22px",
            padding: "5px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginRight: "30px",
            "&:hover": {
              cursor: "pointer",
            },
          }}
          onClick={() => { console.log("Add user") }}
        >
          <PersonAddAltIcon sx={{ fontSize: "22px" }} />
        </Box>
        <div style={{ fontSize: "12px" }}>Members:</div>
        <Box
          sx={{
            width: "30px",
            height: "30px",
            backgroundColor: "#7c7c7c6e",
            borderRadius: "8px",
            marginLeft: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginRight: "30px",
            "&:hover": {
              cursor: "pointer",
            },
          }}
          onClick={() => { console.log("Filter member") }}
        >
          <p style={{ fontSize: "12px" }}>All</p>
        </Box>
        <p style={{ fontSize: "12px" }}>Lables:</p>
        <Box
          sx={{
            width: "30px",
            height: "30px",
            backgroundColor: "#7c7c7c6e",
            borderRadius: "8px",
            marginLeft: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginRight: "30px",
            "&:hover": {
              cursor: "pointer",
            },
          }}
          onClick={() => { console.log("Filter lables") }}
        >
          <p style={{ fontSize: "12px" }}>All</p>
        </Box>
      </Box >
      <DetailBoard ListOfBoard={boardLists} />
    </Box >
  );
};

export default ProjectDetail;

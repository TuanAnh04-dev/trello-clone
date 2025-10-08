import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import { useEffect, useState } from "react";
import { useProjectStore } from "../../store/project";
import { useBoardStore } from "../../store/board";
import { useCardStore } from "../../store/card";
import { useNavigate } from "react-router-dom";
import type { Board } from "../../types/board";
import { useListStore } from "../../store/list";

const ListProject = () => {
  const listProject = useProjectStore((state) => state.listProject);
  useEffect(() => {
    useProjectStore.getState().getList();
  }, []);
  const navigate = useNavigate();
  const [arrBoard, setArrBoard] = useState<Board[]>([]);
  const handleClickProeject = async (id: string) => {
    await useBoardStore.getState().getList();
    await useCardStore.getState().getList();

    useBoardStore.getState().listBoard.forEach((e) => {
      if (e.project_id == id) {
        arrBoard.push(e);
      }
    });
    if (arrBoard.length > 0) {
      useListStore.getState().getList();
      navigate(`/projects/${id}/b/${arrBoard[0].id}`);
    } else {
      navigate(`/projects/${id}`);
    }
  };
  return (
    <div style={{ paddingLeft: "15%", paddingRight: "15%" }}>
      <Typography
        sx={{
          fontSize: "24px",
          fontWeight: "bold",
          color: "#B6C2CF",
          display: "flex",
          alignItems: "center",
          justifyContent: "start",
          flexWrap: "wrap",
        }}
      >
        {/* Box project */}
        {listProject.map((project) => (
          <Box
            sx={{
              margin: "10px",
              width: "272px",
              height: "150px",
              backgroundColor: "#353c42ff",
              display: "flex",
              alignItems: "end",
              justifyContent: "start",
              borderRadius: "6px",
              padding: "10px",
              ":hover": {
                marginTop: "5px",
                boxShadow: "0 0 5px 0 rgb(114, 114, 114)",
                cursor: "pointer",
              },
              fontSize: "18px",
              fontWeight: 500,
            }}
            onClick={() => {
              handleClickProeject(project.id);
            }}
          >
            <div style={{ paddingLeft: "10px", paddingBottom: "5px" }}>
              {project.name}
            </div>
          </Box>
        ))}

        {/* Box Thêm mới */}

        <Box
          sx={{
            margin: "10px",
            width: "272px",
            height: "150px",
            backgroundColor: "#22272B",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "6px",
            padding: "10px",
            boxShadow: "0 0 5px 0 rgb(114, 114, 114)",

            ":hover": {
              marginTop: "5px",
              cursor: "pointer",
            },
            fontSize: "20px",
            fontWeight: 500,
          }}
          onClick={() => {
            // console.log("Pressed project name !");
          }}
        >
          <AddIcon sx={{ fontSize: "40px", color: "#B6C2CF" }} />
          <Box style={{ fontSize: "20px", fontWeight: 500, color: "#B6C2CF" }}>
            Thêm mới
          </Box>
        </Box>
      </Typography>
    </div>
  );
};

export default ListProject;

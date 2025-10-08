import BoardBar from "../../layouts/board_bar";
import Card from "@mui/material/Card";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import Typography from "@mui/material/Typography";
import PatternIcon from "@mui/icons-material/ViewKanban";
import { useBoardStore } from "../../store/board";
import { useEffect } from "react";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Box from "@mui/material/Box";

const ListBoard = () => {
  const listData = useBoardStore((state) => state.listBoard);
  useEffect(() => {
    useBoardStore.getState().getList();
  }, []);
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {listData && listData.length > 0 && <BoardBar dataInject={listData[0]} />}
      <div
        style={{
          paddingTop: "10px",
          paddingLeft: "10px",
          paddingRight: "10px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          // backgroundColor: "red",
        }}
      >
        {/* <ScrollContainer className="scroll-horizontal-container"> */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "row",
            gap: "10px",
            minHeight: "88px",
            overflowX: "auto",
            alignItems: "flex-start",
          }}
        >
          {listData &&
            listData.length > 0 &&
            listData[0].lists.map((data: any) => (
              <Card
                sx={{
                  padding: "5px 5px 0px 5px",
                  backgroundColor: "#101204",
                  borderRadius: "10px",
                  minHeight: "88px",
                  maxHeight: "720px",
                  width: "270px",
                  display: "flex",
                  flexDirection: "column",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "14px",
                    color: "#B6C2CF",
                    fontWeight: 600,
                    lineHeight: "20px",
                    paddingLeft: "5px",
                    marginBottom: "5px",
                  }}
                >
                  <div
                    style={{
                      padding: "5px",
                      fontSize: "14px",
                      color: "#B6C2CF",
                      fontWeight: 600,
                      lineHeight: "20px",
                    }}
                  >
                    {data.title}
                  </div>
                  <MoreHorizIcon sx={{ fontSize: "18px", color: "#B6C2CF" }} />
                </div>

                {/* Lists */}
                {data.cards.map((card: any) => (
                  <Typography
                    key={card._id}
                    sx={{
                      padding: "5px 5px 5px 5px",
                      color: "#B6C2CF",
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "20px",
                      height: "30px",
                      width: "100%",
                      backgroundColor: "#22272B",
                      borderRadius: "4px",
                      marginBottom: "6px",
                      ":hover": { border: "1px solid #B6C2CF" },
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "start",
                        alignItems: "center",
                        height: "100%",
                        fontSize: "13px",
                      }}
                    >
                      <FormControlLabel
                        sx={{
                          "& .MuiSvgIcon-root": {
                            fontSize: 20,
                          },
                          marginRight: "0px",
                        }}
                        value="false"
                        control={
                          <Checkbox
                            icon={
                              <RadioButtonUncheckedIcon
                                sx={{ color: "#B6C2CF" }}
                              />
                            } // khi chưa check
                            checkedIcon={
                              <CheckCircleIcon sx={{ color: "#22A06B" }} />
                            }
                          />
                        }
                        color="#B6C2CF"
                        label=""
                      />
                      {card.title}
                    </div>
                  </Typography>
                ))}
                {/* Lists */}

                <div
                  style={{
                    backgroundColor: "transparent",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <IconButton
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "3px",
                      textTransform: "none",
                      backgroundColor: "transparent",
                      ":hover": { backgroundColor: "grey.800" },
                      borderRadius: "8px",
                      width: "220px",
                      justifyContent: "flex-start",
                      paddingLeft: "5px",
                      marginBottom: "5px",
                    }}
                    onClick={() => {
                      console.log("Thêm mới nè....");
                    }}
                  >
                    <AddIcon sx={{ fontSize: "16px", color: "#B6C2CF" }} />
                    <div style={{ fontSize: "12px", color: "#B6C2CF" }}>
                      Thêm mới
                    </div>
                  </IconButton>
                  <IconButton
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      ":hover": { backgroundColor: "grey.800" },
                      borderRadius: "8px",
                    }}
                    onClick={() => {
                      console.log("Tạo mẫu....");
                    }}
                  >
                    <PatternIcon sx={{ fontSize: "18px", color: "#B6C2CF" }} />
                  </IconButton>
                </div>
              </Card>
            ))}
        </Box>
        {/* </ScrollContainer> */}
      </div>
    </div>
  );
};

export default ListBoard;

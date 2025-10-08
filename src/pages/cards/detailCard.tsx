import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import type { Card } from "../../types/card";
import CloseIcon from '@mui/icons-material/Close';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import InsertPhotoIcon from '@mui/icons-material/InsertPhoto';
import CampaignIcon from '@mui/icons-material/Campaign';
import IconButton from '@mui/material/IconButton';
import ListIcon from '@mui/icons-material/List';
import Typography from "@mui/material/Typography";
import CheckBoxOutlinedIcon from '@mui/icons-material/CheckBoxOutlined';
import { useEffect, useState } from "react";
import { useTaskStore } from "../../store/task";
import type { Task } from "../../types/task";
import EditIcon from '@mui/icons-material/Edit';
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import TurnedInNotIcon from '@mui/icons-material/TurnedInNot';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessAlarmsIcon from '@mui/icons-material/AccessAlarms';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import ChatOutlinedIcon from '@mui/icons-material/ChatOutlined';
import { useActionStore } from "../../store/action";
import type { Action } from "../../types/action";
import { useUserStore } from "../../store/user";
import nullAvatar from '../../assets/images/nullAvatar.png';
import dayjs from "dayjs";

interface cardDetailProps {
    modal: boolean;
    setModal: () => void;
    card: Card;
}


const CardDetail = ({ modal, setModal, card }: cardDetailProps) => {

    const [data, setData] = useState<Task[]>([]);
    const [dataAction, setDataAction] = useState<Action[]>([]);
    const [value, setValue] = useState(card.description);
    const taskByCardId = useTaskStore(state => state.taskByCardId);
    const listMember = useUserStore.getState().userByListId;
    const style = {
        minWidth: '900px',
        // maxWidth: '70%',
        minHeight: '40vh',
        maxHeight: '80vh',
        marginBottm: '20px',
        bgcolor: '#242528',
        color: "black",
        borderTopLeftRadius: '12px',
        borderTopRightRadius: '12px',
        outline: 'none',
    };

    useEffect(() => {
        setData(useTaskStore.getState().taskByCardId);

    }, [taskByCardId]);

    useEffect(() => {
        useActionStore.getState().getActionByCardId(card.id);
        setDataAction(useActionStore.getState().actionByCardId);
    }, [dataAction]);
    const [desState, setDesState] = useState<boolean>(false);

    const actionParse = (action: string, data: any) => {
        if (action == 'commentCard') {
            return (
                <Box
                    sx={{
                        marginTop: '3px',
                        padding: '5px',
                        borderRadius: '4px',
                        border: '1px solid darkgrey',
                        bgcolor: 'grey.800',
                    }}
                >
                    {data.text}
                </Box>
            );
        } else if (action == "createCard") {
            // console.log('data: ', data.list.name);
            return (
                <p>
                    Đã tạo thẻ '{data.list.name}'
                </p>
            );
        } else {
            // console.log("data: ", data);
            return (
                <p>
                    Đã di chuyển thẻ này từ <strong><u>{data?.fromList.name}</u></strong> đến <strong><u>{data?.toList.name}</u></strong>
                </p>
            );
        }
    }
    return (

        <Modal open={modal} onClose={setModal} sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
        }}>
            <Box sx={style}>
                {/* Header */}
                <Box
                    component={'div'}
                    sx={{
                        height: 'auto',
                        borderTopLeftRadius: '12px',
                        borderTopRightRadius: '12px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '5px',
                        marginRight: '5px',
                        marginLeft: '5px',
                        color: 'white',
                        borderBottom: '1px solid grey',
                    }}
                >
                    <div style={{ paddingLeft: '15px' }}>{card.name}</div>
                    <Box
                        sx={{
                            display: 'flex',
                            gap: 1,
                        }}
                    >
                        <IconButton onClick={() => { }}>
                            <CampaignIcon sx={{ fontSize: "24px", color: 'white' }} />
                        </IconButton>
                        <div
                            style={{ borderLeft: "1px solid white", marginTop: '3px', marginBottom: '3px', }}
                        ></div>
                        <IconButton onClick={() => { }}>
                            <InsertPhotoIcon sx={{ fontSize: "24px", color: 'white' }} />
                        </IconButton>
                        <IconButton onClick={() => { }}>
                            <MoreHorizIcon sx={{ fontSize: "24px", color: 'white' }} />
                        </IconButton>
                        <IconButton onClick={() => { setModal() }}>
                            <CloseIcon sx={{ fontSize: "24px", color: 'white' }} />
                        </IconButton>
                    </Box>
                </Box>
                {/* Body */}
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        color: 'white',
                        padding: '8px 10px 8px 10px',
                        gap: 1,
                        height: 'auto',
                        minHeight: '40vh',
                        maxHeight: 'calc(80vh - 60px)',
                        flexWrap: 'wrap',
                    }}
                >
                    {/* Content column */}
                    <Box
                        sx={{
                            width: '70%',
                            height: 'auto',
                            maxHeight: 'calc(80vh - 60px)',
                            flex: '1 1 500px'
                        }}
                    >
                        {/* Mô tả row */}
                        <Box
                            sx={{
                                // backgroundColor: 'red',
                                display: 'flex',
                                flexDirection: 'row',
                                justifyContent: 'start',
                                height: 'auto',
                                padding: '6px',
                            }}
                        >
                            <ListIcon sx={{ fontSize: '30px', marginRight: '10px' }} />
                            <Box
                                sx={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'start',
                                    width: '100%',
                                    height: 'auto',
                                    marginLeft: '10px',
                                    // backgroundColor: 'yellow',
                                }}
                            >
                                <Typography variant="h6">
                                    Mô tả
                                </Typography>
                                {
                                    (desState === true || card.description === null)
                                        ?
                                        <TextField
                                            multiline
                                            autoFocus
                                            minRows={3}
                                            placeholder={'Thêm mô tả chi tiết...'}
                                            onBlur={() => {
                                                setDesState(!desState);
                                            }}
                                            sx={{
                                                backgroundColor: 'lightgrey',
                                                // marginTop: '10px',
                                                maxHeight: '40vh',
                                                overflowY: 'auto',
                                                whiteSpace: 'normal',
                                                wordBreak: 'break-word',
                                                overflowWrap: 'break-all',
                                            }}
                                            value={value}
                                            onChange={(e) => setValue(e.target.value)}
                                        />
                                        :
                                        <Box
                                            component={'button'}
                                            onClick={() => {
                                                setDesState(!desState);
                                                // console.log('Đã thay đổi component');
                                            }}
                                            sx={{
                                                width: '100%',
                                                padding: '3px',
                                                height: 'auto',
                                                maxHeight: '40vh',
                                                overflowY: 'auto',
                                                whiteSpace: 'normal',
                                                wordBreak: 'break-word',
                                                overflowWrap: 'break-all',
                                                boxSizing: 'border-box',
                                                textAlign: 'start',
                                                '&:hover': {
                                                    cursor: 'pointer',
                                                }
                                            }}
                                        >
                                            {card.description}
                                        </Box>

                                }
                                {/* Button action row */}
                                <Box
                                    sx={{
                                        display: 'flex',
                                        flexDirection: 'row',
                                        justifyContent: 'start',
                                        marginTop: '50px',
                                        width: '100%',
                                        flexWrap: 'wrap',
                                        gap: 0.5,
                                        paddingRight: '6px',
                                    }}
                                >
                                    <Button
                                        variant="outlined"
                                        sx={{
                                            padding: 0.5,
                                            color: 'gray',
                                            borderColor: "gray",
                                            '&:hover': {
                                                // borderColor: 'red',     // viền khi hover
                                            },
                                            textTransform: 'none',
                                            fontSize: '12px',
                                            fontWeight: 600,
                                            textAlign: 'center',


                                        }}
                                    >
                                        <PersonOutlineIcon sx={{ fontSize: '20px' }} />
                                        Thành viên
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        sx={{
                                            padding: 0.5,
                                            color: 'gray',
                                            borderColor: "gray",
                                            '&:hover': {
                                                // borderColor: 'red',     // viền khi hover
                                            },
                                            textTransform: 'none',
                                            fontSize: '12px',
                                            fontWeight: 600,
                                            textAlign: 'center',


                                        }}
                                    >
                                        <TurnedInNotIcon />
                                        Nhãn
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        sx={{
                                            padding: 0.5,
                                            color: 'gray',
                                            borderColor: "gray",
                                            '&:hover': {
                                                // borderColor: 'red',     // viền khi hover
                                            },
                                            textTransform: 'none',
                                            fontSize: '12px',
                                            fontWeight: 600,
                                            textAlign: 'center',



                                        }}
                                    >
                                        <CalendarMonthIcon />
                                        Ngày quá hạn
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        sx={{
                                            padding: 0.5,
                                            color: 'gray',
                                            borderColor: "gray",
                                            '&:hover': {
                                                // borderColor: 'red',     // viền khi hover
                                            },
                                            textTransform: 'none',
                                            fontSize: '12px',
                                            fontWeight: 600,
                                            textAlign: 'center',



                                        }}
                                    >
                                        <AccessAlarmsIcon />
                                        Bấm giờ
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        sx={{
                                            padding: 0.5,
                                            color: 'gray',
                                            borderColor: "gray",
                                            '&:hover': {
                                                // borderColor: 'red',     // viền khi hover
                                            },
                                            textTransform: 'none',
                                            fontSize: '12px',
                                            fontWeight: 600,
                                            textAlign: 'center',



                                        }}
                                    >
                                        <AttachFileIcon />
                                        Đính kèm
                                    </Button>
                                </Box>
                            </Box>
                        </Box>

                        {/* Task row */}
                        <Box
                            sx={{

                                display: 'flex',
                                flexDirection: 'row',
                                justifyContent: 'start',
                                height: 'auto',
                                padding: '6px',
                                marginTop: '20px'
                            }}
                        >
                            <CheckBoxOutlinedIcon sx={{ fontSize: '30px', marginRight: '10px' }} />
                            <Box
                                sx={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'start',
                                    width: '100%',
                                    height: 'auto',
                                    gap: 1
                                }}
                            >
                                <Typography variant="h6">
                                    Công việc
                                </Typography>
                                <Box
                                    component={'button'}
                                    onClick={() => {
                                        // console.log('Đã thay đổi component');
                                    }}
                                    sx={{
                                        width: '100%',
                                        padding: '3px',
                                        height: 'auto',
                                        maxHeight: 'inherit',
                                        overflowY: 'auto',
                                        whiteSpace: 'normal',
                                        wordBreak: 'break-word',
                                        overflowWrap: 'break-word',
                                        boxSizing: 'border-box',
                                        textAlign: 'start',
                                    }}
                                    onChange={() => { }}
                                >
                                    {
                                        data && data.map((task) => (
                                            <div>
                                                {/* {task.name} */}
                                                <Box
                                                    component={"button"}
                                                    sx={{
                                                        width: '100%',
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        padding: '0px 10px 0px 0px',
                                                        borderRadius: '4px',
                                                        '&:hover': {
                                                            backgroundColor: 'grey',
                                                        }
                                                    }}
                                                >
                                                    <div>
                                                        {/* checkbox của task list */}
                                                        <FormControlLabel
                                                            control={
                                                                <Checkbox
                                                                    sx={{
                                                                        color: 'white'
                                                                    }}
                                                                    checked={task.is_completed}
                                                                    onChange={async (_, checked) => {
                                                                        useTaskStore.setState((state) => ({
                                                                            taskByCardId: state.taskByCardId.map(t => t.id === task.id ? { ...task, is_completed: checked } : t)
                                                                        }));
                                                                        await useTaskStore.getState().editTaskById({ "is_completed": checked }, task.id.toString());
                                                                    }}
                                                                />
                                                            }
                                                            label={undefined}
                                                        />
                                                        {task.name}
                                                    </div>
                                                    <EditIcon style={{ fontSize: "18px" }} />
                                                </Box>
                                            </div>
                                        ))
                                    }
                                    <Box
                                        component={"button"}
                                        sx={{
                                            backgroundColor: 'lightgrey',
                                            height: '54px',
                                            width: 'calc(100%)',
                                            marginTop: '5px',
                                            padding: '5px',
                                            display: 'flex',
                                            justifyContent: 'start',
                                            alignItems: 'start',
                                            color: 'grey',
                                            '&:hover': {
                                                cursor: 'pointer'
                                            },
                                            "&:focus": {
                                                outline: "3px solid #1976d2",
                                                outlineOffset: "2px",
                                            },

                                        }}
                                        onClick={() => { }}
                                    >
                                        Thêm 1 task khác...
                                    </Box>
                                </Box>
                            </Box>
                        </Box>

                    </Box>
                    {/* Action column */}
                    <Box
                        sx={{
                            width: '30%',
                            height: 'auto',
                            minHeight: '50vh',
                            maxHeight: 'calc(80vh - 60px)',
                            overflowY: 'auto',
                            flex: '1 1 280px',
                        }}
                    >
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                padding: '10px',
                            }}
                        >
                            <Box sx={{
                                display: 'flex',
                                gap: 1,
                                fontSize: 12,
                                fontWeight: 500,
                                alignItems: 'center'
                            }}>
                                <ChatOutlinedIcon style={{ fontSize: 22, marginTop: '1px' }} />
                                Nhận xét và hoạt động
                            </Box>
                            <Button sx={{ textTransform: 'none', padding: '5px 10px', bgcolor: '#3c3d42ff', fontSize: '13px', color: 'inherit', borderRadius: '6px' }}>
                                Hiện chi tiết
                            </Button>
                        </Box>
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                padding: '0px 10px',
                            }}
                        >
                            <TextField
                                multiline
                                autoFocus
                                minRows={1}
                                style={{
                                    backgroundColor: 'lightgrey',
                                    borderRadius: '4px',
                                    fontSize: '13px',
                                    // height: '25px',
                                    width: '100%',
                                    color: 'grey',
                                    border: 'none',
                                    padding: '0px'
                                }}
                                placeholder="Write comment..."
                            />
                        </Box>
                        <Typography sx={{ fontSize: '13px', }}>
                            {dataAction && dataAction!.map((a) => (
                                <Box
                                    sx={{
                                        display: 'flex',
                                        flexDirection: 'row',
                                        marginTop: '3px',
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={listMember?.find(i => (i.id == a.user_id))?.avatar_url || nullAvatar}
                                        alt="Avatar"
                                        sx={{
                                            borderRadius: 10,
                                            objectFit: 'cover',
                                            width: '24px',
                                            height: '24px',
                                            marginRight: '10px',
                                            marginTop: '15px'
                                        }}
                                    >
                                    </Box>
                                    <div>
                                        <Box
                                            component='div'
                                            sx={{
                                                display: 'flex',
                                                flexDirection: 'row',
                                                fontSize: '13px',
                                                width: '100%',
                                                wordBreak: 'break-word',
                                                overflowWrap: 'break-word',
                                                marginTop: '10px',
                                            }}
                                        >
                                            <Typography
                                                component='span'
                                                sx={{
                                                    fontWeight: 600,
                                                    fontSize: '14px',
                                                    whiteSpace: 'nowrap',
                                                    mr: '3px',
                                                }}
                                            >
                                                {listMember?.find(i => (i.id == a.user_id))?.name || 'Trống'}
                                                <span
                                                    style={{
                                                        fontSize: '11px',
                                                        fontWeight: 300,
                                                        fontStyle: 'italic',
                                                        color: 'lightgrey',
                                                        marginLeft: '5px'
                                                    }}>
                                                    {dayjs(a.created_at).format("DD-MM-YYYY [lúc] HH:mm")}
                                                </span>
                                            </Typography>
                                        </Box>
                                        <Typography
                                            sx={{
                                                fontSize: '12px',
                                                width: '100%',
                                                wordBreak: 'break-word',
                                                overflowWrap: 'break-word',
                                                lineHeight: 1.5,
                                                letterSpacing: '0.2px',
                                                marginTop: '2px'
                                            }}
                                        >
                                            {a.data && actionParse(a.type, a.data)}

                                        </Typography>
                                    </div>
                                </Box>
                            ))}
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </Modal >
    );
}
export default CardDetail;
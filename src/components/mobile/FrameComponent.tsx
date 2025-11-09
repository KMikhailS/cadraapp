import type {FunctionComponent} from "react";
import { Typography, Box, Button } from "@mui/material";

export type FrameComponentType = {
    className?: string;
};

const FrameComponent = ({ className = "" }: FrameComponentType) => {
    return (
        <section
            className={`self-stretch flex items-start !pt-0 !pb-[3px] !pl-[35px] !pr-[35px] box-border max-w-full text-left text-lg text-[#000] font-['Andada_Pro'] ${className}`}
        >
            <Box className="flex-1 flex flex-col items-start gap-[25px] max-w-full">
                <Box className="self-stretch h-[21px] flex items-start !pt-0 !pb-0 !pl-[37px] !pr-[41px] box-border">
                    <Typography
                        className="self-stretch w-[245px] relative inline-block whitespace-nowrap"
                        variant="inherit"
                        variantMapping={{ inherit: "b" }}
                        sx={{ fontWeight: "700" }}
                    >
                        Автоматические отклики
                    </Typography>
                </Box>
                <Box className="w-[323px] shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 flex flex-col items-start !pt-[31px] !pb-[27px] !pl-5 !pr-3.5 box-border gap-[37px] max-w-full text-base">
                    <Box className="w-[323px] h-[340px] relative shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 hidden max-w-full" />
                    <Box className="self-stretch flex flex-col items-start gap-[17px]">
                        <Box className="self-stretch h-[38px] flex items-start !pt-0 !pb-0 !pl-[5px] !pr-0 box-border">
                            <Typography
                                className="self-stretch flex-1 relative z-[1]"
                                variant="inherit"
                                variantMapping={{ inherit: "b" }}
                                sx={{ fontWeight: "700" }}
                            >
                                Руководитель отдела по работе с <br />
                                клиентами
                            </Typography>
                        </Box>
                        <Box className="self-stretch flex flex-col items-start gap-1.5 text-[10px] text-[#677283]">
                            <Box className="self-stretch rounded-[10px] bg-[#fafafa] flex flex-col items-start !pt-2 !pb-[15px] !pl-3.5 !pr-3.5 gap-1 z-[1]">
                                <Box className="w-[289px] h-[67px] relative rounded-[10px] bg-[#fafafa] hidden" />
                                <div className="w-[165px] relative leading-3 inline-block z-[2]">
                                    Количество найденных вакансий
                                </div>
                                <Typography
                                    className="!m-0 h-7 relative text-[#000] inline-block z-[2]"
                                    variant="inherit"
                                    variantMapping={{ inherit: "h3" }}
                                    sx={{
                                        fontFamily: "Raleway",
                                        fontWeight: "700",
                                        fontSize: "24px",
                                    }}
                                >
                                    830
                                </Typography>
                            </Box>
                            <Box className="self-stretch rounded-[10px] bg-[#fafafa] flex flex-col items-start !pt-[11px] !pb-3 !pl-3.5 !pr-3.5 gap-1 z-[1]">
                                <Box className="w-[289px] h-[67px] relative rounded-[10px] bg-[#fafafa] hidden" />
                                <div className="w-[135px] relative leading-3 inline-block z-[2]">
                                    Доступно откликов сегодня
                                </div>
                                <Typography
                                    className="!m-0 h-7 relative text-[#000] inline-block z-[2]"
                                    variant="inherit"
                                    variantMapping={{ inherit: "h3" }}
                                    sx={{
                                        fontFamily: "Raleway",
                                        fontWeight: "700",
                                        fontSize: "24px",
                                    }}
                                >
                                    200
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                    <Button
                        className="self-stretch h-[50px] !pt-4 !pb-4 !pl-[37px] !pr-[35px] box-border z-[1]"
                        disableElevation
                        variant="contained"
                        sx={{
                            textTransform: "none",
                            color: "#000",
                            fontSize: "15",
                            background: "#8ee800",
                            borderRadius: "9px",
                            "&:hover": { background: "#8ee800" },
                            height: 50,
                        }}
                    >
                        Запустить отправку откликов
                    </Button>
                </Box>
            </Box>
        </section>
    );
};

export default FrameComponent as FunctionComponent<FrameComponentType>;

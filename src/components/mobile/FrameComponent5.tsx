import type {FunctionComponent} from "react";
import { Typography, Box } from "@mui/material";
import FrameComponent1 from "./FrameComponent1";

export type FrameComponent5Type = {
    className?: string;
};

const FrameComponent5: FunctionComponent<FrameComponent5Type> = ({
                                                                     className = "",
                                                                 }) => {
    return (
        <section
            className={`self-stretch flex items-start !pt-0 !pb-[35px] !pl-6 !pr-[17px] box-border max-w-full text-left text-xl text-[#000] font-[Raleway] ${className}`}
        >
            <Box className="flex-1 flex flex-col items-start gap-[43px] max-w-full">
                <Typography
                    className="!m-0 w-[329px] h-[38px] relative flex items-center max-w-full"
                    variant="inherit"
                    variantMapping={{ inherit: "h2" }}
                    sx={{ fontWeight: "700", fontSize: "32px" }}
                >
                    Как это работает ?
                </Typography>
                <Box className="w-[311px] flex items-start !pt-0 !pb-[7px] !pl-3 !pr-3 box-border">
                    <Box className="flex-1 flex flex-col items-start gap-[43px]">
                        <FrameComponent1 c7="/c-7@2x.png" />
                        <FrameComponent1 frameBoxPadding="0px 1px" c7="/c-21@2x.png" />
                        <Box className="self-stretch flex items-start gap-[15px]">
                            <img
                                className="h-[60px] w-[60px] relative rounded-[50%] object-cover"
                                alt=""
                                src="/c-31@2x.png"
                            />
                            <Box className="flex-1 flex flex-col items-start !pt-[7px] !pb-0 !pl-0 !pr-0">
                                <div className="relative font-medium">
                                    <Typography className="!m-0" variant="inherit">
                                        Вакансии подберутся
                                    </Typography>
                                    <Typography className="!m-0" variant="inherit">
                                        автоматически
                                    </Typography>
                                </div>
                            </Box>
                        </Box>
                    </Box>
                </Box>
                <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-[11px] !pr-0 box-border max-w-full">
                    <Box className="flex-1 flex flex-col items-start gap-[25px] max-w-full">
                        <Box className="self-stretch flex flex-col items-start gap-[42px]">
                            <Box className="self-stretch flex items-start flex-wrap content-start gap-4">
                                <img
                                    className="h-[60px] w-[60px] relative rounded-[50%] object-cover"
                                    loading="lazy"
                                    alt=""
                                    src="/c-41@2x.png"
                                />
                                <Box className="flex-1 flex flex-col items-start !pt-[7px] !pb-0 !pl-0 !pr-0 box-border min-w-[172px]">
                                    <div className="w-[265px] relative font-medium inline-block">
                                        <Typography className="!m-0" variant="inherit">
                                            Cadra
                                        </Typography>
                                        <Typography
                                            className="!m-0"
                                            variant="inherit"
                                        >{`оценивает вакансии `}</Typography>
                                    </div>
                                </Box>
                            </Box>
                            <Box className="w-[305px] flex items-start gap-4">
                                <Box className="flex flex-col items-start !pt-1 !pb-0 !pl-0 !pr-0">
                                    <img
                                        className="w-[60px] h-[60px] relative rounded-[50%] object-cover"
                                        loading="lazy"
                                        alt=""
                                        src="/c-51@2x.png"
                                    />
                                </Box>
                                <div className="flex-1 relative font-medium">
                                    <Typography className="!m-0" variant="inherit">
                                        Отправляет автоклики
                                    </Typography>
                                    <Typography className="!m-0" variant="inherit">
                                        с сопроводительными письмами
                                    </Typography>
                                </div>
                            </Box>
                        </Box>
                        <FrameComponent1 frameBoxPadding="0px 1px" c7="/c-61@2x.png" />
                    </Box>
                </Box>
            </Box>
        </section>
    );
};

export default FrameComponent5;

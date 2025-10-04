import type {FunctionComponent} from "react";
import { Box, Typography } from "@mui/material";

export type FrameComponent111Type = {
    className?: string;
};

const FrameComponent111: FunctionComponent<FrameComponent111Type> = ({
                                                                         className = "",
                                                                     }) => {
    return (
        <section
            className={`self-stretch flex items-start justify-end !pt-0 !pb-[90px] !pl-0 !pr-px box-border max-w-full text-left text-[64px] text-[#000] font-[Raleway] mq750:!pb-[38px] mq750:box-border mq1050:!pb-[58px] mq1050:box-border ${className}`}
        >
            <Box className="flex-1 bg-[#fff] flex flex-col items-start !pt-[120px] !pb-[225px] !pl-[185px] !pr-[118px] box-border gap-40 max-w-full mq750:gap-20 mq750:!pl-[92px] mq750:!pr-[59px] mq750:box-border mq450:gap-10 mq450:!pt-[51px] mq450:!pb-[95px] mq450:!pl-5 mq450:!pr-5 mq450:box-border mq1050:!pt-[78px] mq1050:!pb-[146px] mq1050:box-border">
                <Box className="w-[1440px] h-[854px] relative bg-[#fff] hidden max-w-full" />
                <Box className="self-stretch flex items-start justify-center !pt-0 !pb-0 !pl-0 !pr-0 box-border max-w-full">
                    <Typography
                        className="!m-0 relative inline-block text-center z-[1] mq750:text-[51px] mq450:text-[38px]"
                        variant="inherit"
                        variantMapping={{ inherit: "h1" }}
                        sx={{ fontWeight: "700" }}
                    >
                        Клиенты уже получили офферы
                    </Typography>
                </Box>
                <section className="w-[1037px] flex flex-col items-start gap-20 max-w-full mq750:gap-5 mq1050:gap-10">
                    <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-2.5 !pr-3.5 box-border max-w-full">
                        <Box className="flex-1 flex items-start justify-between gap-5 max-w-full mq1225:flex-wrap">
                            <Box className="h-[95px] flex flex-col items-start !pt-[3px] !pb-0 !pl-0 !pr-0 box-border">
                                <img
                                    className="self-stretch flex-1 relative max-w-full overflow-hidden max-h-full object-cover z-[1]"
                                    loading="lazy"
                                    alt=""
                                />
                            </Box>
                            <Box className="flex items-start gap-[74px] max-w-full mq750:gap-[37px] mq450:gap-[18px] mq1050:flex-wrap">
                                <img
                                    className="w-[335px] relative max-h-full object-cover max-w-full z-[1]"
                                    loading="lazy"
                                    alt=""
                                />
                                <img
                                    className="w-[272px] relative max-h-full object-cover z-[1]"
                                    loading="lazy"
                                    alt=""
                                />
                            </Box>
                        </Box>
                    </Box>
                    <Box className="self-stretch flex items-end justify-between gap-5 mq1225:flex-wrap">
                        <Box className="h-[99px] flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-[33px] box-border">
                            <img
                                className="self-stretch flex-1 relative max-w-full overflow-hidden max-h-full object-cover z-[1]"
                                loading="lazy"
                                alt=""
                            />
                        </Box>
                        <Box className="h-24 flex flex-col items-start justify-end !pt-0 !pb-[3px] !pl-0 !pr-0 box-border">
                            <img
                                className="self-stretch flex-1 relative max-w-full overflow-hidden max-h-full object-cover z-[1]"
                                loading="lazy"
                                alt=""
                            />
                        </Box>
                        <Box className="h-[90px] flex flex-col items-start justify-end !pt-0 !pb-1.5 !pl-0 !pr-0 box-border">
                            <img
                                className="self-stretch flex-1 relative max-w-full overflow-hidden max-h-full object-cover z-[1]"
                                loading="lazy"
                                alt=""
                            />
                        </Box>
                    </Box>
                </section>
            </Box>
        </section>
    );
};

export default FrameComponent111;

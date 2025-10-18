import type {FunctionComponent} from "react";
import { Box, Typography } from "@mui/material";

export type FrameComponent111Type = {
    className?: string;
};

const OffersExaplmes: FunctionComponent<FrameComponent111Type> = ({
                                                                         className = "",
                                                                     }) => {
    return (
        <section
            className={`self-stretch flex items-center justify-center !pt-0 !pb-[90px] !pl-0 !pr-0 box-border max-w-full text-left text-[64px] text-[#000] font-[Raleway] mq750:!pb-[38px] mq750:box-border mq1050:!pb-[58px] mq1050:box-border ${className}`}
        >
            <Box className="flex flex-col items-center !pt-[40px] !pb-[80px] !pl-[70px] !pr-[70px] box-border gap-16 max-w-full mq750:gap-12 mq750:!pl-[35px] mq750:!pr-[35px] mq750:box-border mq450:gap-8 mq450:!pt-[30px] mq450:!pb-[40px] mq450:!pl-5 mq450:!pr-5 mq450:box-border">
                <Box className="self-stretch flex items-start justify-center !pt-0 !pb-0 !pl-0 !pr-0 box-border max-w-full">
                    <Typography
                        className="!m-0 relative inline-block text-center z-[1] mq750:text-[28px] mq450:text-[20px] uppercase tracking-wider"
                        variant="inherit"
                        variantMapping={{ inherit: "h2" }}
                        sx={{ fontWeight: "600", color: "#131212", fontSize: "32px", letterSpacing: "0.05em" }}
                    >
                        Клиенты уже получили офферы
                    </Typography>
                </Box>
                <Box className="self-stretch grid grid-cols-3 gap-6 max-w-full mq750:gap-4 mq1050:grid-cols-2 mq450:grid-cols-1">
                    <Box className="flex items-center justify-center bg-[#f5f5f5] rounded-xl px-6 py-4 min-h-[80px]">
                        <img
                            className="max-w-[160px] h-auto object-contain"
                            loading="lazy"
                            alt="РЖД"
                            src="/images/rzd.svg"
                        />
                    </Box>
                    <Box className="flex items-center justify-center bg-[#f5f5f5] rounded-xl px-6 py-4 min-h-[80px]">
                        <img
                            className="max-w-[160px] h-auto object-contain"
                            loading="lazy"
                            alt="МТС"
                            src="/images/mts.svg"
                        />
                    </Box>
                    <Box className="flex items-center justify-center bg-[#f5f5f5] rounded-xl px-6 py-4 min-h-[80px]">
                        <img
                            className="max-w-[160px] h-auto object-contain"
                            loading="lazy"
                            alt="Сбер"
                            src="/images/sber.svg"
                        />
                    </Box>
                    <Box className="flex items-center justify-center bg-[#f5f5f5] rounded-xl px-6 py-4 min-h-[80px]">
                        <img
                            className="max-w-[160px] h-auto object-contain"
                            loading="lazy"
                            alt="2GIS"
                            src="/images/2gis.svg"
                        />
                    </Box>
                    <Box className="flex items-center justify-center bg-[#f5f5f5] rounded-xl px-6 py-4 min-h-[80px]">
                        <img
                            className="max-w-[160px] h-auto object-contain"
                            loading="lazy"
                            alt="X5 Group"
                            src="/images/x5group.svg"
                        />
                    </Box>
                    <Box className="flex items-center justify-center bg-[#f5f5f5] rounded-xl px-6 py-4 min-h-[80px]">
                        <img
                            className="max-w-[160px] h-auto object-contain"
                            loading="lazy"
                            alt="Т-Банк"
                            src="/images/t-bank.svg"
                        />
                    </Box>
                </Box>
            </Box>
        </section>
    );
};

export default OffersExaplmes;

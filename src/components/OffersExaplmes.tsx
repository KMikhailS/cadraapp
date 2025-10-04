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
            <Box className="bg-[#fff] flex flex-col items-center !pt-[120px] !pb-[225px] !pl-[70px] !pr-[70px] box-border gap-40 max-w-full mq750:gap-20 mq750:!pl-[35px] mq750:!pr-[35px] mq750:box-border mq450:gap-10 mq450:!pt-[51px] mq450:!pb-[95px] mq450:!pl-5 mq450:!pr-5 mq450:box-border mq1050:!pt-[78px] mq1050:!pb-[146px] mq1050:box-border">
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
                <section className="self-stretch grid grid-cols-3 gap-y-20 gap-x-20 max-w-full mq750:gap-10 mq1050:grid-cols-1">
                    <Box className="flex items-center justify-center">
                        <img
                            className="max-w-full h-auto object-contain z-[1]"
                            loading="lazy"
                            alt="РЖД"
                            src="/images/rzd.svg"
                        />
                    </Box>
                    <Box className="flex items-center justify-center">
                        <img
                            className="max-w-full h-auto object-contain z-[1]"
                            loading="lazy"
                            alt="МТС"
                            src="/images/mts.svg"
                        />
                    </Box>
                    <Box className="flex items-center justify-center">
                        <img
                            className="max-w-full h-auto object-contain z-[1]"
                            loading="lazy"
                            alt="Сбер"
                            src="/images/sber.svg"
                        />
                    </Box>
                    <Box className="flex items-center justify-center">
                        <img
                            className="max-w-full h-auto object-contain z-[1]"
                            loading="lazy"
                            alt="2GIS"
                            src="/images/2gis.svg"
                        />
                    </Box>
                    <Box className="flex items-center justify-center">
                        <img
                            className="max-w-full h-auto object-contain z-[1]"
                            loading="lazy"
                            alt="X5 Group"
                            src="/images/x5group.svg"
                        />
                    </Box>
                    <Box className="flex items-center justify-center">
                        <img
                            className="max-w-full h-auto object-contain z-[1]"
                            loading="lazy"
                            alt="Т-Банк"
                            src="/images/t-bank.svg"
                        />
                    </Box>
                </section>
            </Box>
        </section>
    );
};

export default OffersExaplmes;

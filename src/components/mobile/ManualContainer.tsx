import type {FunctionComponent} from "react";
import { Typography, Box } from "@mui/material";
import StatsValues from "./StatsValues";

export type ManualContainerType = {
    className?: string;
    statsValuesProp?: string;
    statsValuesProp1?: string;
    statsValuesStatDivider?: string;
    statsValuesStatDivider1?: string;
    statsValuesPadding?: string;
    statsValuesPadding1?: string;
    statsValuesGap?: string;
    statsValuesGap1?: string;
};

const ManualContainer = ({
                             className = "",
                             statsValuesProp,
                             statsValuesProp1,
                             statsValuesStatDivider,
                             statsValuesStatDivider1,
                             statsValuesPadding,
                             statsValuesPadding1,
                             statsValuesGap,
                             statsValuesGap1,
                         }: ManualContainerType) => {
    return (
        <section
            className={`self-stretch h-[379px] flex items-center justify-center !pt-0 !pb-3 !pl-[35px] !pr-[35px] box-border max-w-full text-left text-2xl text-[#000] font-[Raleway] ${className}`}
        >
            <Box className="flex flex-col items-center justify-center gap-[15px] max-w-full">
                <Box className="flex items-center justify-center !pt-0 !pb-0 !pl-0 !pr-0">
                    <Box className="flex items-start gap-[9px]">
                        <Typography
                            className="relative inline-block min-w-[30px]"
                            variant="inherit"
                            variantMapping={{ inherit: "b" }}
                            sx={{ fontWeight: "700" }}
                        >
                            ☹️
                        </Typography>
                        <Typography
                            className="relative inline-block whitespace-nowrap"
                            variant="inherit"
                            variantMapping={{ inherit: "b" }}
                            sx={{
                                fontFamily: "'Andada Pro'",
                                fontSize: "18px",
                                fontWeight: "700",
                            }}
                        >
                            Ручной отклик
                        </Typography>
                    </Box>
                </Box>
                <Box className="w-[323px] shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 flex flex-col items-start !pt-[21px] !pb-[38px] !pl-3.5 !pr-3.5 box-border relative gap-[18px] max-w-full z-[1] text-base">
                    <Box className="w-[323px] h-[328px] relative shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 hidden max-w-full z-[0]" />
                    <Box className="self-stretch h-[38px] flex items-start !pt-0 !pb-0 !pl-[3px] !pr-2 box-border">
                        <Typography
                            className="self-stretch flex-1 relative z-[2]"
                            variant="inherit"
                            variantMapping={{ inherit: "b" }}
                            sx={{ fontWeight: "700" }}
                        >
                            Руководитель отдела по работе с <br />
                            клиентами
                        </Typography>
                    </Box>
                    <Box className="self-stretch flex flex-col items-start gap-1.5 text-[10px] text-[#677283]">
                        <StatsValues
                            statsValuesPadding={statsValuesPadding}
                            statsValuesGap={statsValuesGap}
                            prop={statsValuesProp}
                            statDivider={statsValuesStatDivider}
                        />
                        <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-[3px] !pr-0">
                            <Box className="flex-1 rounded-[10px] bg-[#fafafa] flex flex-col items-start !pt-[7px] !pb-3 !pl-3.5 !pr-3.5 gap-2 z-[2]">
                                <Box className="w-[289px] h-[67px] relative rounded-[10px] bg-[#fafafa] hidden" />
                                <div className="relative z-[3]">Собеседований</div>
                                <Box className="flex items-start !pt-0 !pb-0 !pl-0.5 !pr-0.5 text-2xl text-[#000]">
                                    <Typography
                                        className="!m-0 relative z-[3]"
                                        variant="inherit"
                                        variantMapping={{ inherit: "h3" }}
                                        sx={{ fontWeight: "700" }}
                                    >
                                        0
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                        <StatsValues
                            statsValuesPadding={statsValuesPadding1}
                            statsValuesGap={statsValuesGap1}
                            prop={statsValuesProp1}
                            statDivider={statsValuesStatDivider1}
                        />
                    </Box>
                    <img
                        className="w-[339.4px] h-[339.4px] absolute !!m-[0 important] top-[-11px] left-[-13px] object-contain z-[4]"
                        loading="lazy"
                        alt=""
                        src="/images/line.png"
                    />
                </Box>
            </Box>
        </section>
    );
};

export default ManualContainer as FunctionComponent<ManualContainerType>;

import {type FunctionComponent, useMemo, type CSSProperties } from "react";
import { Box, Typography } from "@mui/material";

export type StatsValuesType = {
    className?: string;
    prop?: string;
    statDivider?: string;

    /** Style props */
    statsValuesPadding?: CSSProperties["padding"];
    statsValuesGap?: CSSProperties["gap"];
};

const StatsValues = ({
                         className = "",
                         statsValuesPadding,
                         statsValuesGap,
                         prop,
                         statDivider,
                     }: StatsValuesType) => {
    const statsValuesStyle: CSSProperties = useMemo(() => {
        return {
            padding: statsValuesPadding,
            gap: statsValuesGap,
        };
    }, [statsValuesPadding, statsValuesGap]);

    return (
        <Box
            className={`self-stretch rounded-[10px] bg-[#fafafa] flex flex-col items-start !pt-2.5 !pb-[11px] !pl-[17px] !pr-[17px] gap-1.5 z-[2] text-left text-[10px] text-[#677283] font-[Raleway] ${className}`}
            style={statsValuesStyle}
        >
            <Box className="w-[289px] h-[67px] relative rounded-[10px] bg-[#fafafa] hidden" />
            <div className="relative z-[3]">{prop}</div>
            <Box className="flex items-start !pt-0 !pb-0 !pl-0.5 !pr-0.5 text-2xl text-[#000]">
                <Typography
                    className="!m-0 relative z-[3]"
                    variant="inherit"
                    variantMapping={{ inherit: "h3" }}
                    sx={{ fontWeight: "700" }}
                >
                    {statDivider}
                </Typography>
            </Box>
        </Box>
    );
};

export default StatsValues as FunctionComponent<StatsValuesType>;

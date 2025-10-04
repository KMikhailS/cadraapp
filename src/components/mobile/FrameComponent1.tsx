import {type FunctionComponent, useMemo, type CSSProperties } from "react";
import { Typography, Box } from "@mui/material";

export type FrameComponent1Type = {
    className?: string;
    c7?: string;

    /** Style props */
    frameBoxPadding?: CSSProperties["padding"];
};

const FrameComponent1: FunctionComponent<FrameComponent1Type> = ({
                                                                     className = "",
                                                                     frameBoxPadding,
                                                                     c7,
                                                                 }) => {
    const frameBox2Style: CSSProperties = useMemo(() => {
        return {
            padding: frameBoxPadding,
        };
    }, [frameBoxPadding]);

    return (
        <Box
            className={`flex items-start !pt-0 !pb-0 !pl-[3px] !pr-[3px] text-left text-xl text-[#000] font-[Raleway] ${className}`}
            style={frameBox2Style}
        >
            <Box className="flex items-start gap-3">
                <img
                    className="h-[60px] w-[60px] relative rounded-[50%] object-cover"
                    alt=""
                    src={c7}
                />
                <Box className="flex flex-col items-start !pt-[7px] !pb-0 !pl-0 !pr-0">
                    <div className="relative font-medium">
                        <Typography className="!m-0" variant="inherit">
                            Выберите
                        </Typography>
                        <Typography className="!m-0" variant="inherit">
                            подходящий тариф
                        </Typography>
                    </div>
                </Box>
            </Box>
        </Box>
    );
};

export default FrameComponent1;

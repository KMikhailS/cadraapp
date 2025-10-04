import {type FunctionComponent, useMemo, type CSSProperties } from "react";
import { Typography, Box } from "@mui/material";

export type FrameComponentType = {
    className?: string;
    text?: string;
    imageSrc?: string;

    /** Style props */
    frameBoxGap?: CSSProperties["gap"];
    frameBoxPadding?: CSSProperties["padding"];
    frameBoxPadding1?: CSSProperties["padding"];
};

const AboutComponent: FunctionComponent<FrameComponentType> = ({
                                                                   className = "",
                                                                   text = "Выберите\nподходящий тариф",
                                                                   imageSrc = "",
                                                                   frameBoxGap,
                                                                   frameBoxPadding,
                                                                   frameBoxPadding1,
                                                               }) => {
    const frameBoxStyle: CSSProperties = useMemo(() => {
        return {
            gap: frameBoxGap,
            padding: frameBoxPadding,
        };
    }, [frameBoxGap, frameBoxPadding]);

    const frameBox1Style: CSSProperties = useMemo(() => {
        return {
            padding: frameBoxPadding1,
        };
    }, [frameBoxPadding1]);

    return (
        <Box
            className={`flex items-start gap-[37px] text-left text-xl text-[#000] font-[Raleway] mq450:gap-[18px] mq450:flex-wrap ${className}`}
            style={frameBoxStyle}
        >
            {imageSrc && (
                <img
                    className="h-[84px] w-[84px] relative rounded-[50%] object-cover"
                    loading="lazy"
                    alt=""
                    src={imageSrc}
                />
            )}
            <Box
                className="flex flex-col items-start !pt-3.5 !pb-0 !pl-0 !pr-0"
                style={frameBox1Style}
            >
                <div className="relative font-medium mq450:text-base">
                    {text.split('\n').map((line, index) => (
                        <Typography key={index} className="!m-0" variant="inherit">
                            {line}
                        </Typography>
                    ))}
                </div>
            </Box>
        </Box>
    );
};

export default AboutComponent;

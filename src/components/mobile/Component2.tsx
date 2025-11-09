import {type FunctionComponent, useMemo, type CSSProperties } from "react";
import { Box, Typography } from "@mui/material";

export type Component2Type = {
    className?: string;
    prop?: string;
    prop1?: string;
    cadra?: string;

    /** Style props */
    boxPadding?: CSSProperties["padding"];
    boxGap?: CSSProperties["gap"];
    ellipseBoxBackgroundColor?: CSSProperties["backgroundColor"];
    cadraHeight?: CSSProperties["height"];
};

const Component2 = ({
                        className = "",
                        boxPadding,
                        boxGap,
                        ellipseBoxBackgroundColor,
                        prop,
                        prop1,
                        cadra,
                        cadraHeight,
                    }: Component2Type) => {
    const boxStyle: CSSProperties = useMemo(() => {
        return {
            padding: boxPadding,
            gap: boxGap,
        };
    }, [boxPadding, boxGap]);

    const ellipseBoxStyle: CSSProperties = useMemo(() => {
        return {
            backgroundColor: ellipseBoxBackgroundColor,
        };
    }, [ellipseBoxBackgroundColor]);

    const cadraStyle: CSSProperties = useMemo(() => {
        return {
            height: cadraHeight,
        };
    }, [cadraHeight]);

    return (
        <Box
            className={`w-[364px] rounded-[15px] bg-[#fafafa] flex flex-col items-start !pt-[19px] !pb-[50px] !pl-[25px] !pr-5 box-border gap-9 max-w-full text-left text-base text-gray-02-10 font-[Raleway] ${className}`}
            style={boxStyle}
        >
            <Box className="w-[364px] h-[244px] relative rounded-[15px] bg-[#fafafa] hidden max-w-full" />
            <Box className="flex flex-col items-start gap-[13px]">
                <Box className="flex items-start gap-2">
                    <Box className="h-12 w-12 relative">
                        <Box
                            className="absolute top-[0px] left-[0px] rounded-[50%] bg-[#7b5cdc] w-full h-full z-[1]"
                            style={ellipseBoxStyle}
                        />
                        <div className="absolute top-[15px] left-[13px] font-semibold inline-block min-w-[21px] z-[2]">
                            {prop}
                        </div>
                    </Box>
                    <Box className="flex flex-col items-start !pt-3 !pb-0 !pl-0 !pr-0 text-xl text-[#000]">
                        <Typography
                            className="!m-0 relative z-[1]"
                            variant="inherit"
                            variantMapping={{ inherit: "h3" }}
                            sx={{ fontWeight: "700" }}
                        >
                            {prop1}
                        </Typography>
                    </Box>
                </Box>
                <Box className="flex items-center gap-1 z-[1]">
                    {[...Array(5)].map((_, index) => (
                        <img
                            key={index}
                            className="w-[26px] h-[26px]"
                            loading="lazy"
                            alt="star"
                            src="/images/star-5.png"
                        />
                    ))}
                </Box>
            </Box>
            <div
                className="w-[303px] h-[52px] relative text-[11px] font-light text-[#000] flex items-center z-[1]"
                style={cadraStyle}
            >
                {cadra}
            </div>
        </Box>
    );
};

export default Component2 as FunctionComponent<Component2Type>;

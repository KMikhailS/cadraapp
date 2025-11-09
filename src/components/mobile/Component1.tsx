import {type FunctionComponent, useMemo, type CSSProperties } from "react";
import { Box } from "@mui/material";

export type Component1Type = {
    className?: string;
    prop?: string;
    hhru?: string;

    /** Style props */
    boxPadding?: CSSProperties["padding"];
    boxGap?: CSSProperties["gap"];
};

const Component1 = ({
                        className = "",
                        boxPadding,
                        boxGap,
                        prop,
                        hhru,
                    }: Component1Type) => {
    const box1Style: CSSProperties = useMemo(() => {
        return {
            padding: boxPadding,
            gap: boxGap,
        };
    }, [boxPadding, boxGap]);

    return (
        <Box
            className={`w-[364px] rounded-[10px] bg-[#fafafa] flex flex-col items-start !pt-[9px] !pb-[18px] !pl-5 !pr-[18px] box-border relative gap-[15px] max-w-full text-left text-[11px] text-[#000] font-[Raleway] ${className}`}
            style={box1Style}
        >
            <Box className="w-[364px] h-[120px] relative rounded-[10px] bg-[#fafafa] hidden max-w-full z-[0]" />
            <img
                className="w-[15px] h-[15px] absolute !!m-[0 important] top-[8px] right-[11px] z-[1]"
                loading="lazy"
                alt=""
                src="/images/polygon.png"
            />
            <div className="relative font-semibold z-[1]">{prop}</div>
            <div className="relative font-light z-[1]">{hhru}</div>
        </Box>
    );
};

export default Component1 as FunctionComponent<Component1Type>;

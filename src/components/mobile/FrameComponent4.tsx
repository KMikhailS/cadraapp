import type {FunctionComponent} from "react";
import { Box } from "@mui/material";

export type FrameComponent4Type = {
    className?: string;
};

const FrameComponent4: FunctionComponent<FrameComponent4Type> = ({
                                                                     className = "",
                                                                 }) => {
    return (
        <section
            className={`flex items-start !pt-0 !pb-0 !pl-[37px] !pr-[33px] box-border max-w-full ${className}`}
        >
            <Box className="flex flex-col items-end gap-[49px] max-w-full">
                <Box className="flex items-end gap-[47px]">
                    <Box className="flex flex-col items-start justify-end !pt-0 !pb-px !pl-0 !pr-0">
                        <img
                            className="self-stretch relative max-w-full overflow-hidden max-h-full object-cover"
                            loading="lazy"
                            alt=""
                            src="/images/t-bank.svg"
                        />
                    </Box>
                    <img
                        className="w-[143px] relative max-h-full object-cover"
                        loading="lazy"
                        alt=""
                        src="/images/mts.svg"
                    />
                </Box>
                <Box className="flex items-start justify-end !pt-0 !pb-0 !pl-0 !pr-[3px]">
                    <Box className="flex items-end gap-12">
                        <img
                            className="w-[140px] relative max-h-full object-cover"
                            loading="lazy"
                            alt=""
                            src="/images/x5group.svg"
                        />
                        <img
                            className="w-[132px] relative max-h-full object-cover"
                            loading="lazy"
                            alt=""
                            src="/images/rzd.svg"
                        />
                    </Box>
                </Box>
            </Box>
        </section>
    );
};

export default FrameComponent4;

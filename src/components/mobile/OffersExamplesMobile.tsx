import type {FunctionComponent} from "react";
import { Box } from "@mui/material";

export type FrameComponent4Type = {
    className?: string;
};

const OffersExamplesMobile: FunctionComponent<FrameComponent4Type> = ({
                                                                     className = "",
                                                                 }) => {
    return (
        <section
            className={`self-stretch flex items-center justify-center !pt-0 !pb-0 !pl-[37px] !pr-[33px] box-border max-w-full ${className}`}
        >
            <Box className="grid grid-cols-2 gap-8 max-w-full">
                <img
                    className="w-[140px] h-[140px] object-contain"
                    loading="lazy"
                    alt=""
                    src="/images/t-bank.svg"
                />
                <img
                    className="w-[140px] h-[140px] object-contain"
                    loading="lazy"
                    alt=""
                    src="/images/mts.svg"
                />
                <img
                    className="w-[140px] h-[140px] object-contain"
                    loading="lazy"
                    alt=""
                    src="/images/x5group.svg"
                />
                <img
                    className="w-[140px] h-[140px] object-contain"
                    loading="lazy"
                    alt=""
                    src="/images/rzd.svg"
                />
            </Box>
        </section>
    );
};

export default OffersExamplesMobile;

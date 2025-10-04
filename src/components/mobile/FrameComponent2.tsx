import type {FunctionComponent} from "react";
import { Box } from "@mui/material";

export type FrameComponent2Type = {
    className?: string;
};

const FrameComponent2: FunctionComponent<FrameComponent2Type> = ({
                                                                     className = "",
                                                                 }) => {
    return (
        <Box className={`flex-1 flex flex-col items-start gap-12 ${className}`}>
            <Box className="self-stretch flex items-end gap-[49px]">
                <img
                    className="w-[135px] relative max-h-full object-cover"
                    loading="lazy"
                    alt=""
                    src="/x5group-11@2x.png"
                />
                <img
                    className="w-[135px] relative max-h-full object-cover"
                    loading="lazy"
                    alt=""
                    src="/60b886fe249293897653361@2x.png"
                />
            </Box>
            <Box className="w-[301px] flex items-start justify-between gap-5">
                <Box className="self-stretch w-[120px] flex flex-col items-start !pt-[5px] !pb-0 !pl-0 !pr-0 box-border">
                    <img
                        className="self-stretch flex-1 relative max-w-full overflow-hidden max-h-full object-cover"
                        loading="lazy"
                        alt=""
                        src="/2GIS-031@2x.png"
                    />
                </Box>
                <img
                    className="w-[117px] relative max-h-full object-cover"
                    loading="lazy"
                    alt=""
                    src="/bjyxbmp9o7o5knvhnrxinh1ownac9nfd-11@2x.png"
                />
            </Box>
        </Box>
    );
};

export default FrameComponent2;

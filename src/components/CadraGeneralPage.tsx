import type {FunctionComponent} from "react";
import { Box } from "@mui/material";
import Navigator1 from "../components/Navigator1";
import FrameComponent11 from "../components/FrameComponent11";
import FrameComponent111 from "../components/FrameComponent111";
import FrameComponent1111 from "../components/FrameComponent1111";
import FrameComponent11111 from "../components/FrameComponent11111";
import Podval from "../components/Podval";

const CadraGeneralPage: FunctionComponent = () => {
    return (
        <Box className="w-full relative bg-[#eaf1fe] overflow-hidden flex flex-col items-end leading-[normal] tracking-[normal]">
            <Navigator1 />
            <FrameComponent11 />
            <FrameComponent111 />
            <FrameComponent1111 />
            <FrameComponent11111 />
            <Podval />
        </Box>
    );
};

export default CadraGeneralPage;

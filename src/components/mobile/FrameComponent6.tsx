import type {FunctionComponent} from "react";
import { Typography, Box, Button } from "@mui/material";

export type FrameComponent6Type = {
    className?: string;
};

const FrameComponent6: FunctionComponent<FrameComponent6Type> = ({
                                                                     className = "",
                                                                 }) => {
    return (
        <section
            className={`self-stretch flex items-start !pt-0 !pb-[27px] !pl-9 !pr-[21px] box-border max-w-full text-left text-[32px] text-[#000] font-[Raleway] ${className}`}
        >
            <Box className="flex-1 flex flex-col items-start gap-[38px] max-w-full">
                <Box className="w-[329px] flex items-start !pt-0 !pb-[5px] !pl-0 !pr-0 box-border max-w-full">
                    <Typography
                        className="!m-0 flex-1 relative inline-block max-w-full"
                        variant="inherit"
                        variantMapping={{ inherit: "h2" }}
                        sx={{ fontWeight: "700" }}
                    >
                        Тарифы
                    </Typography>
                </Box>
                <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-px !pr-0 box-border max-w-full">
                    <Box className="h-[400px] w-[335px] relative rounded-[50px] bg-[#34c759] max-w-full">
                        <Box className="absolute top-[0px] left-[0px] rounded-[50px] bg-[#34c759] w-full h-full hidden" />
                        <Button
                            className="absolute top-[298px] left-[39px] z-[1]"
                            disableElevation
                            variant="contained"
                            sx={{
                                background: "#fcc979",
                                borderRadius: "20px",
                                "&:hover": { background: "#fcc979" },
                                width: 250,
                                height: 60,
                            }}
                        />
                    </Box>
                </Box>
                <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-px !pr-0 box-border max-w-full">
                    <Box className="flex-1 flex items-start relative max-w-full">
                        <img
                            className="h-[400px] flex-1 relative rounded-[50px] max-w-full overflow-hidden"
                            loading="lazy"
                            alt=""
                            src="/Rectangle-59.svg"
                        />
                        <Button
                            className="h-[60px] w-[250px] absolute !!m-[0 important] bottom-[54px] left-[39px] z-[1]"
                            disableElevation
                            variant="contained"
                            sx={{
                                background: "#fcc979",
                                borderRadius: "20px",
                                "&:hover": { background: "#fcc979" },
                                width: 250,
                                height: 60,
                            }}
                        />
                    </Box>
                </Box>
                <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-px !pr-0 box-border max-w-full">
                    <Box className="h-[400px] w-[335px] relative rounded-[50px] bg-[#000] max-w-full">
                        <Box className="absolute top-[0px] left-[0px] rounded-[50px] bg-[#000] w-full h-full hidden" />
                        <Button
                            className="absolute top-[290px] left-[39px] z-[1]"
                            disableElevation
                            variant="contained"
                            sx={{
                                background: "#fcc979",
                                borderRadius: "20px",
                                "&:hover": { background: "#fcc979" },
                                width: 250,
                                height: 60,
                            }}
                        />
                    </Box>
                </Box>
            </Box>
        </section>
    );
};

export default FrameComponent6;

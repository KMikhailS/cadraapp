import type {FunctionComponent} from "react";
import { Typography, Box, Button } from "@mui/material";

export type FrameComponent11Type = {
    className?: string;
};

const FrameComponent11: FunctionComponent<FrameComponent11Type> = ({className = "",}) => {
    return (
        <section
            className={`w-[1382px] flex items-start justify-end !pt-0 !pb-[146px] !pl-[3px] !pr-[3px] box-border max-w-full mq750:!pb-[62px] mq750:box-border mq1225:!pb-[95px] mq1225:box-border ${className}`}
        >
            <Box className="flex-1 flex items-start gap-[21px] max-w-full mq1225:flex-wrap">
                <section className="w-[589px] flex flex-col items-start !pt-[93px] !pb-0 !pl-0 !pr-0 box-border max-w-full text-left text-[64px] text-[#000] font-[Raleway] mq750:!pt-[60px] mq750:box-border mq750:min-w-full mq1225:flex-1">
                    <Box className="self-stretch flex flex-col items-start gap-[73px] max-w-full mq750:gap-9 mq450:gap-[18px]">
                        <Box className="self-stretch flex flex-col items-start gap-[39px] max-w-full mq750:gap-[19px]">
                            <Box className="w-[545px] flex items-start !pt-0 !pb-0 !pl-px !pr-px box-border max-w-full">
                                <Typography
                                    className="!m-0 flex-1 relative inline-block max-w-full mq750:text-[51px] mq450:text-[38px]"
                                    variant="inherit"
                                    variantMapping={{ inherit: "h1" }}
                                    sx={{ fontWeight: "700" }}
                                >
                                    Работа мечты быстрее, чем вы думаете
                                </Typography>
                            </Box>
                            <Typography
                                className="!m-0 relative mq750:text-[26px] mq450:text-[19px]"
                                variant="inherit"
                                variantMapping={{ inherit: "h2" }}
                                sx={{ fontWeight: "500", fontSize: "32px" }}
                            >
                                Cadra откликается на сотни вакансий HH. Больше приглашений —
                                меньше рутины.
                            </Typography>
                        </Box>
                        <Box className="flex items-start !pt-0 !pb-0 !pl-20 !pr-20 box-border max-w-full mq750:!pl-10 mq750:!pr-10 mq750:box-border">
                            <Button
                                className="h-[98px] w-[365px] !pt-[25px] !pb-[26px] !pl-12 !pr-12 box-border max-w-full"
                                disableElevation
                                variant="contained"
                                sx={{
                                    textTransform: "none",
                                    color: "#fff",
                                    fontSize: "40",
                                    background: "#004dff",
                                    borderRadius: "20px",
                                    "&:hover": { background: "#004dff" },
                                    width: 365,
                                    height: 98,
                                }}
                            >
                                Найти работу
                            </Button>
                        </Box>
                    </Box>
                </section>
                <Box className="h-[938px] flex-1 relative rounded-t-none rounded-br-none rounded-bl-[200px] bg-[#26a4fe] min-w-[498px] max-w-full mq750:min-w-full" />
            </Box>
        </section>
    );
};

export default FrameComponent11;

import type {FunctionComponent} from "react";
import { Box, Typography, Button } from "@mui/material";

export type FrameComponent11111Type = {
    className?: string;
};

const FrameComponent11111: FunctionComponent<FrameComponent11111Type> = ({
                                                                             className = "",
                                                                         }) => {
    return (
        <main
            className={`self-stretch h-[1164px] flex items-start justify-end !pt-0 !pb-[234px] !pl-0 !pr-[11px] box-border max-w-full mq750:!pb-[99px] mq750:box-border mq1225:!pb-[152px] mq1225:box-border ${className}`}
        >
            <Box className="self-stretch w-[1440px] bg-[#fff] overflow-x-auto shrink-0 flex items-start justify-between !pt-[79px] !pb-[82px] !pl-24 !pr-[71px] box-border gap-5 max-w-[101%] mq750:!pl-12 mq750:!pr-[35px] mq750:box-border mq450:!pl-5 mq450:!pt-[33px] mq450:!pb-[34px] mq450:box-border mq1050:!pt-[51px] mq1050:!pb-[53px] mq1050:box-border">
                <Box className="h-[930px] w-[1440px] relative bg-[#fff] shrink-0 hidden" />
                <section className="self-stretch w-[350px] shrink-0 flex flex-col items-start !pt-[168px] !pb-0 !pl-0 !pr-0 box-border max-w-full text-left text-2xl text-[#000] font-[Raleway] mq750:!pt-[109px] mq750:box-border mq450:!pt-[71px] mq450:box-border">
                    <Box className="self-stretch flex-1 flex flex-col items-start gap-[23px] max-w-full">
                        <Box className="flex items-start !pt-0 !pb-0 !pl-[140px] !pr-[140px] mq450:!pl-5 mq450:!pr-5 mq450:box-border">
                            <Typography
                                className="!m-0 relative z-[1] mq450:text-[19px]"
                                variant="inherit"
                                variantMapping={{ inherit: "h3" }}
                                sx={{ fontWeight: "700" }}
                            >
                                Старт
                            </Typography>
                        </Box>
                        <Box className="self-stretch flex-1 rounded-[30px] bg-[#34c759] flex flex-col items-start !pt-[235px] !pb-14 !pl-[35px] !pr-[35px] box-border gap-[171px] max-w-full z-[1] text-[#fff] mq750:!pt-[153px] mq750:!pb-9 mq750:box-border mq450:gap-[85px]">
                            <Box className="w-[350px] h-[550px] relative rounded-[30px] bg-[#34c759] hidden max-w-full" />
                            <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-[72px] !pr-[73px] mq450:!pl-5 mq450:!pr-5 mq450:box-border">
                                <Typography
                                    className="!m-0 relative z-[1] mq450:text-[19px]"
                                    variant="inherit"
                                    variantMapping={{ inherit: "h3" }}
                                    sx={{ fontWeight: "700" }}
                                >
                                    300 рублей
                                </Typography>
                            </Box>
                            <Box className="self-stretch flex-1 relative rounded-[20px] bg-[#fcc979] z-[1]" />
                        </Box>
                    </Box>
                </section>
                <section className="self-stretch w-[375px] shrink-0 flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-[25px] box-border gap-[93px] max-w-full text-left text-[64px] text-[#000] font-[Raleway] mq450:gap-[46px]">
                    <Box className="flex items-start !pt-0 !pb-0 !pl-[46px] !pr-[29px] mq450:!pl-5 mq450:box-border">
                        <Typography
                            className="!m-0 w-[275px] relative flex items-center shrink-0 z-[1] mq750:text-[51px] mq450:text-[38px]"
                            variant="inherit"
                            variantMapping={{ inherit: "h2" }}
                            sx={{ fontWeight: "700" }}
                        >
                            Тарифы
                        </Typography>
                    </Box>
                    <Box className="self-stretch flex-1 flex flex-col items-start gap-[23px] max-w-full text-2xl">
                        <Box className="flex items-start !pt-0 !pb-0 !pl-[93px] !pr-[93px] mq450:!pl-5 mq450:!pr-5 mq450:box-border">
                            <Typography
                                className="!m-0 relative z-[1] mq450:text-[19px]"
                                variant="inherit"
                                variantMapping={{ inherit: "h3" }}
                                sx={{ fontWeight: "700" }}
                            >
                                Продвинутый
                            </Typography>
                        </Box>
                        <Box className="self-stretch flex-1 rounded-[30px] bg-[#0088ff] flex flex-col items-start !pt-[228px] !pb-14 !pl-[35px] !pr-[35px] box-border gap-[178px] max-w-full z-[1] text-[#fff] mq750:!pt-[148px] mq750:!pb-9 mq750:box-border mq450:gap-[89px]">
                            <Box className="w-[350px] h-[550px] relative rounded-[30px] bg-[#0088ff] hidden max-w-full" />
                            <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-20 !pr-[63px] mq450:!pl-5 mq450:!pr-5 mq450:box-border">
                                <Typography
                                    className="!m-0 relative z-[1] mq450:text-[19px]"
                                    variant="inherit"
                                    variantMapping={{ inherit: "h3" }}
                                    sx={{ fontWeight: "700" }}
                                >
                                    600 рублей
                                </Typography>
                            </Box>
                            <Box className="self-stretch flex-1 relative rounded-[20px] bg-[#fcc979] z-[1]" />
                        </Box>
                    </Box>
                </section>
                <section className="self-stretch w-[350px] shrink-0 flex flex-col items-start !pt-[168px] !pb-0 !pl-0 !pr-0 box-border max-w-full text-left text-2xl text-[#000] font-[Raleway] mq750:!pt-[109px] mq750:box-border mq450:!pt-[71px] mq450:box-border">
                    <Box className="self-stretch flex-1 flex flex-col items-start gap-[23px] max-w-full">
                        <Box className="flex items-start !pt-0 !pb-0 !pl-[107px] !pr-[107px] box-border max-w-full mq450:!pl-5 mq450:!pr-5 mq450:box-border">
                            <Typography
                                className="!m-0 relative z-[1] mq450:text-[19px]"
                                variant="inherit"
                                variantMapping={{ inherit: "h3" }}
                                sx={{ fontWeight: "700" }}
                            >{`Премиум `}</Typography>
                        </Box>
                        <Box className="self-stretch flex-1 rounded-[30px] bg-[#000] flex flex-col items-start !pt-[228px] !pb-14 !pl-[45px] !pr-[25px] box-border gap-[178px] max-w-full z-[1] text-[#fff] mq750:!pt-[148px] mq750:!pb-9 mq750:box-border mq450:gap-[89px] mq450:!pl-5 mq450:box-border">
                            <Box className="w-[350px] h-[550px] relative rounded-[30px] bg-[#000] hidden max-w-full" />
                            <Box className="flex items-start !pt-0 !pb-0 !pl-[62px] !pr-[62px] mq450:!pl-5 mq450:!pr-5 mq450:box-border">
                                <Typography
                                    className="!m-0 relative z-[2] mq450:text-[19px]"
                                    variant="inherit"
                                    variantMapping={{ inherit: "h3" }}
                                    sx={{ fontWeight: "700" }}
                                >
                                    900 рублей
                                </Typography>
                            </Box>
                            <Button
                                className="self-stretch flex-1 relative z-[2]"
                                disableElevation
                                variant="contained"
                                sx={{
                                    background: "#fcc979",
                                    borderRadius: "20px",
                                    "&:hover": { background: "#fcc979" },
                                }}
                            />
                        </Box>
                    </Box>
                </section>
            </Box>
        </main>
    );
};

export default FrameComponent11111;

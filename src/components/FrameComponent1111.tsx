import type {FunctionComponent} from "react";
import { Typography, Box } from "@mui/material";
import FrameComponent from "./FrameComponent";

export type FrameComponent1111Type = {
    className?: string;
};

const FrameComponent1111: FunctionComponent<FrameComponent1111Type> = ({
                                                                           className = "",
                                                                       }) => {
    return (
        <section
            className={`flex items-start justify-end !pt-0 !pb-[188px] !pl-[70px] !pr-[70px] box-border max-w-full text-left text-[64px] text-[#000] font-[Raleway] mq750:!pb-[122px] mq750:box-border mq1225:!pl-[35px] mq1225:!pr-[35px] mq1225:box-border ${className}`}
        >
            <Box className="w-[1257px] flex flex-col items-start gap-[110px] max-w-full mq750:gap-[55px] mq450:gap-[27px]">
                <Box className="flex items-start !pt-0 !pb-0 !pl-[331px] !pr-[302px] box-border max-w-full mq750:!pl-[82px] mq750:!pr-[75px] mq750:box-border mq450:!pl-5 mq450:!pr-5 mq450:box-border mq1225:!pl-[165px] mq1225:!pr-[151px] mq1225:box-border">
                    <Typography
                        className="!m-0 w-[624px] relative flex items-center shrink-0 max-w-full mq750:text-[51px] mq450:text-[38px]"
                        variant="inherit"
                        variantMapping={{ inherit: "h2" }}
                        sx={{ fontWeight: "700" }}
                    >{`Как это работает `}</Typography>
                </Box>
                <section className="self-stretch flex flex-col items-start gap-[62px] max-w-full text-left text-xl text-[#000] font-[Raleway] mq750:gap-[31px] mq450:gap-[15px]">
                    <Box className="self-stretch flex items-start justify-between gap-5 max-w-full mq1050:flex-wrap">
                        <FrameComponent />
                        <FrameComponent
                            frameBoxGap="32px"
                            frameBoxPadding="0px 45px 0px 0px"
                            frameBoxPadding1="19px 0px 0px"
                        />
                        <Box className="flex flex-col items-start !pt-[5px] !pb-0 !pl-0 !pr-0 box-border max-w-full">
                            <FrameComponent
                                frameBoxGap="37px"
                                frameBoxPadding="unset"
                                frameBoxPadding1="19px 0px 0px"
                            />
                        </Box>
                    </Box>
                    <Box className="flex items-start gap-[77px] max-w-full mq750:gap-[19px] mq1225:gap-[38px] mq1225:flex-wrap">
                        <FrameComponent
                            frameBoxGap="37px"
                            frameBoxPadding="unset"
                            frameBoxPadding1="19px 0px 0px"
                        />
                        <Box className="flex items-start gap-7 max-w-full mq750:flex-wrap">
                            <Box className="flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-1">
                                <img
                                    className="w-[84px] h-[84px] relative rounded-[50%] object-cover"
                                    loading="lazy"
                                    alt=""
                                />
                            </Box>
                            <Box className="flex flex-col items-start !pt-[19px] !pb-0 !pl-0 !pr-0">
                                <div className="relative font-medium mq450:text-base">
                                    <Typography className="!m-0" variant="inherit">
                                        Отправляет автоклики
                                    </Typography>
                                    <Typography className="!m-0" variant="inherit">
                                        с сопроводительными письмами
                                    </Typography>
                                </div>
                            </Box>
                            <Box className="flex flex-col items-start !pt-[5px] !pb-0 !pl-0 !pr-[9px]">
                                <img
                                    className="w-[84px] h-[84px] relative rounded-[50%] object-cover"
                                    loading="lazy"
                                    alt=""
                                />
                            </Box>
                            <Box className="flex flex-col items-start !pt-6 !pb-0 !pl-0 !pr-0">
                                <div className="relative font-medium mq450:text-base">
                                    <Typography className="!m-0" variant="inherit">
                                        Вы получаете
                                    </Typography>
                                    <Typography className="!m-0" variant="inherit">
                                        оффер
                                    </Typography>
                                </div>
                            </Box>
                        </Box>
                    </Box>
                </section>
            </Box>
        </section>
    );
};

export default FrameComponent1111;

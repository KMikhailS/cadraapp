import type {FunctionComponent} from "react";
import { Typography, Box } from "@mui/material";

export type OfferBlockType = {
    className?: string;
};

const OfferBlock = ({ className = "" }: OfferBlockType) => {
    return (
        <section
            className={`self-stretch flex items-start !pt-0 !pb-2.5 !pl-[35px] !pr-[35px] box-border max-w-full text-left text-xl text-[#000] font-[Raleway] ${className}`}
        >
            <Box className="flex-1 flex flex-col items-start gap-[42px] max-w-full">
                <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-3.5 !pr-[19px]">
                    <Typography
                        className="h-[46px] relative flex items-center"
                        variant="inherit"
                        variantMapping={{ inherit: "b" }}
                        sx={{ fontWeight: "700" }}
                    >
                        Наши клиенты уже получили
                        <br />
                        оффер от компаний:
                    </Typography>
                </Box>
                <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-3 !pr-0">
                    <Box className="flex-1 flex items-start gap-[51px]">
                        <img
                            className="w-[125px] relative max-h-full object-cover"
                            loading="lazy"
                            alt=""
                            src="/T-Bank-RU-logo-svg-1-11@2x.png"
                        />
                        <img
                            className="w-[135px] relative max-h-full object-cover"
                            loading="lazy"
                            alt=""
                            src="/60b886fe249293897653361@2x.png"
                        />
                    </Box>
                </Box>
                <Box className="w-[323px] flex flex-col items-end gap-[29px] max-w-full">
                    <Box className="self-stretch flex flex-col items-start gap-[25px]">
                        <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-[9px] !pr-[19px]">
                            <Box className="flex-1 flex items-start gap-10">
                                <img
                                    className="w-[135px] relative max-h-full object-cover"
                                    loading="lazy"
                                    alt=""
                                    src="/x5group-11@2x.png"
                                />
                                <img
                                    className="w-[120px] relative max-h-full object-cover"
                                    loading="lazy"
                                    alt=""
                                    src="/2GIS-031@2x.png"
                                />
                            </Box>
                        </Box>
                        <Box className="self-stretch flex items-start flex-wrap content-start gap-10">
                            <Box className="flex-1 flex flex-col items-start !pt-[5px] !pb-0 !pl-0 !pr-0 box-border min-w-[91px]">
                                <img
                                    className="self-stretch relative max-w-full overflow-hidden max-h-full object-cover"
                                    loading="lazy"
                                    alt=""
                                    src="/11@2x.png"
                                />
                            </Box>
                            <img
                                className="w-[143px] relative max-h-full object-cover"
                                loading="lazy"
                                alt=""
                                src="/alfa-bank-2-1@2x.png"
                            />
                        </Box>
                    </Box>
                    <Box className="w-[311px] flex items-start justify-between gap-5">
                        <img
                            className="w-[117px] relative max-h-full object-cover"
                            loading="lazy"
                            alt=""
                            src="/bjyxbmp9o7o5knvhnrxinh1ownac9nfd-11@2x.png"
                        />
                        <Box className="flex flex-col items-start !pt-[11px] !pb-0 !pl-0 !pr-0">
                            <img
                                className="self-stretch relative max-w-full overflow-hidden max-h-full object-cover"
                                loading="lazy"
                                alt=""
                                src="/i-1@2x.png"
                            />
                        </Box>
                    </Box>
                </Box>
            </Box>
        </section>
    );
};

export default OfferBlock as FunctionComponent<OfferBlockType>;

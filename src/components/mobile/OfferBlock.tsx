import type {FunctionComponent} from "react";
import { Typography, Box } from "@mui/material";

export type OfferBlockType = {
    className?: string;
};

const OfferBlock = ({ className = "" }: OfferBlockType) => {
    return (
        <section
            className={`self-stretch flex items-center justify-center !pt-0 !pb-2.5 !pl-[35px] !pr-[35px] box-border max-w-full text-left text-xl text-[#000] font-[Raleway] ${className}`}
        >
            <Box className="flex-1 flex flex-col items-center gap-[42px] max-w-full">
                <Box className="w-full flex items-center justify-center !pt-0 !pb-0 !pl-0 !pr-0">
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
                <Box className="self-stretch grid grid-cols-2 gap-x-[51px] gap-y-[25px] justify-items-center !pl-0 !pr-0">
                    <img
                        className="w-[125px] h-[50px] object-contain"
                        loading="lazy"
                        alt=""
                        src="/images/t-bank.svg"
                    />
                    <img
                        className="w-[125px] h-[50px] object-contain"
                        loading="lazy"
                        alt=""
                        src="/images/sber.svg"
                    />
                    <img
                        className="w-[125px] h-[50px] object-contain"
                        loading="lazy"
                        alt=""
                        src="/images/x5group.svg"
                    />
                    <img
                        className="w-[125px] h-[50px] object-contain"
                        loading="lazy"
                        alt=""
                        src="/images/2gis.svg"
                    />
                    <img
                        className="w-[125px] h-[50px] object-contain"
                        loading="lazy"
                        alt=""
                        src="/images/mts.svg"
                    />
                    <img
                        className="w-[125px] h-[50px] object-contain"
                        loading="lazy"
                        alt=""
                        src="/images/alfa-bank.png"
                    />
                    <img
                        className="w-[125px] h-[50px] object-contain"
                        loading="lazy"
                        alt=""
                        src="/images/rzd.svg"
                    />
                    <img
                        className="w-[125px] h-[50px] object-contain"
                        loading="lazy"
                        alt=""
                        src="/images/rosseti.png"
                    />
                </Box>
            </Box>
        </section>
    );
};

export default OfferBlock as FunctionComponent<OfferBlockType>;

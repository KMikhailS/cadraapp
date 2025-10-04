import type {FunctionComponent} from "react";
import { Button, Typography, Box } from "@mui/material";
import HeroMobile from "./HeroMobile.tsx";
import FrameComponent4 from "./FrameComponent4.tsx";
import FrameComponent2 from "./FrameComponent2.tsx";
import FrameComponent5 from "./FrameComponent5.tsx";
import FrameComponent6 from "./FrameComponent6.tsx";
import FrameComponent7 from "./FrameComponent7.tsx";

const MobileGeneralPage: FunctionComponent = () => {
    return (
        <Box className="w-full relative bg-[#fff] overflow-hidden flex flex-col items-start !pt-[17px] !pb-0 !pl-0 !pr-0 box-border gap-[65px] leading-[normal] tracking-[normal]">
            <HeroMobile />
            <section className="flex items-start !pt-0 !pb-14 !pl-[41px] !pr-[41px] box-border max-w-full">
                <Button
                    className="h-[90px] w-[300px] !pt-[26px] !pb-[26px] !pl-[43px] !pr-[42px] box-border"
                    disableElevation
                    variant="contained"
                    sx={{
                        textTransform: "none",
                        color: "#fff",
                        fontSize: "32",
                        background: "#004dff",
                        borderRadius: "20px",
                        "&:hover": { background: "#004dff" },
                        width: 300,
                        height: 90,
                    }}
                >
                    Найти работу
                </Button>
            </section>
            <section className="flex items-start !pt-0 !pb-[26px] !pl-6 !pr-6 box-border max-w-full text-left text-[32px] text-[#000] font-[Raleway]">
                <Typography
                    className="!m-0 w-[329px] relative flex items-center shrink-0 max-w-full"
                    variant="inherit"
                    variantMapping={{ inherit: "h1" }}
                    sx={{ fontWeight: "700" }}
                >
          <span className="w-full">
            <Typography className="!m-0" variant="inherit">
              Наши клиенты
            </Typography>
            <Typography className="!m-0" variant="inherit">
              уже получили
            </Typography>
            <Typography className="!m-0" variant="inherit">
              предложения от
            </Typography>
          </span>
                </Typography>
            </section>
            <FrameComponent4 />
            <section className="self-stretch flex items-start !pt-0 !pb-[75px] !pl-[45px] !pr-[29px]">
                <FrameComponent2 />
            </section>
            <FrameComponent5 />
            <FrameComponent6 />
            <FrameComponent7 />
        </Box>
    );
};

export default MobileGeneralPage;

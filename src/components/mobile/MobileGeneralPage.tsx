import type {FunctionComponent} from "react";
import {Button, Typography, Box} from "@mui/material";
import HeroMobile from "./HeroMobile.tsx";
import OffersExamplesMobile from "./OffersExamplesMobile.tsx";
import AboutMobile from "./AboutMobile.tsx";
import TarifsMobile from "./TarifsMobile.tsx";
import PodvalMobile from "./PodvalMobile.tsx";
import {AuthService} from "../../services/auth.service.ts";
import {useNavigate} from "react-router";

const MobileGeneralPage: FunctionComponent = () => {
    const navigate = useNavigate();

    const handleFindJobClick = () => {
        const hhRedirectUrl = AuthService.loginWithHH()
        if (hhRedirectUrl === "") {
            navigate('/search');
        } else {
            window.location.href = hhRedirectUrl;
        }
    };

    return (
        <Box
            className="w-full relative bg-[#fff] overflow-hidden flex flex-col items-start !pt-[17px] !pb-0 !pl-0 !pr-0 box-border gap-[65px] leading-[normal] tracking-[normal]">
            <section id="hero-mobile" className="self-stretch">
                <HeroMobile/>
            </section>
            <section
                className="self-stretch flex items-center justify-center !pt-0 !pb-14 !pl-[41px] !pr-[41px] box-border max-w-full">
                <Button
                    onClick={handleFindJobClick}
                    className="h-[90px] w-[300px] !pt-[26px] !pb-[26px] !pl-[43px] !pr-[42px] box-border"
                    disableElevation
                    variant="contained"
                    sx={{
                        textTransform: "none",
                        color: "#fff",
                        fontSize: "30px",
                        background: "#004dff",
                        borderRadius: "20px",
                        whiteSpace: "nowrap",
                        "&:hover": {background: "#004dff"},
                        width: 300,
                        height: 90,
                        "@media (max-width: 360px)": {
                            fontSize: "24px",
                            width: 250,
                            height: 75,
                        },
                        "@media (max-width: 320px)": {
                            fontSize: "20px",
                            width: 220,
                            height: 65,
                        },
                    }}
                >
                    Найти работу
                </Button>
            </section>
            <section
                className="self-stretch flex items-center justify-center !pt-0 !pb-[26px] !pl-6 !pr-6 box-border max-w-full text-left text-[32px] text-[#000] font-[Raleway]">
                <Typography
                    className="!m-0 relative flex items-center max-w-full text-center"
                    variant="inherit"
                    variantMapping={{inherit: "h1"}}
                    sx={{fontWeight: "700", wordWrap: "break-word", hyphens: "auto"}}
                >
                    Наши клиенты уже получили предложения от
                </Typography>
            </section>
            <OffersExamplesMobile/>
            <section id="about-mobile" className="self-stretch">
                <AboutMobile/>
            </section>
            <section id="tarifs-mobile"  className="self-stretch">
                <TarifsMobile/>
            </section>
            <PodvalMobile/>
        </Box>
    );
};

export default MobileGeneralPage;

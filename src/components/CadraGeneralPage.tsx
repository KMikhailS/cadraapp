import type {FunctionComponent} from "react";
import { Box } from "@mui/material";
import Header from "./Header.tsx";
import Hero from "./Hero.tsx";
import OffersExaplmes from "./OffersExaplmes.tsx";
import About from "./About.tsx";
import Tariffs from "./Tariffs.tsx";
import Podval from "../components/Podval";

const CadraGeneralPage: FunctionComponent = () => {
    return (
        <Box className="w-full relative bg-[#eaf1fe] overflow-hidden flex flex-col items-end leading-[normal] tracking-[normal]">
            <Header />
            <Hero />
            <OffersExaplmes />
            <About />
            <Tariffs />
            <Podval />
        </Box>
    );
};

export default CadraGeneralPage;

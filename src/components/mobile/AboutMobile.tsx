import type {FunctionComponent} from "react";
import { Typography, Box } from "@mui/material";
import AboutComponent from "../AboutComponent.tsx";

export type FrameComponent5Type = {
    className?: string;
};

const AboutMobile: FunctionComponent<FrameComponent5Type> = ({
                                                                     className = "",
                                                                 }) => {
    return (
        <section
            className={`bg-white self-stretch flex items-center justify-center !pt-0 !pb-[35px] !pl-6 !pr-[17px] box-border max-w-full text-left text-xl text-[#000] font-[Raleway] ${className}`}
        >
            <Box className="flex flex-col items-center gap-[43px] max-w-full">
                <Typography
                    className="!m-0 relative flex items-center text-center max-w-full"
                    variant="inherit"
                    variantMapping={{ inherit: "h2" }}
                    sx={{ fontWeight: "700", fontSize: "32px" }}
                >
                    Как это работает ?
                </Typography>
                <Box className="flex flex-col items-stretch gap-[43px] w-full">
                    <AboutComponent
                        text={`Выберите\nподходящий тариф`}
                        imageSrc="/images/c1.svg"
                    />
                    <AboutComponent
                        text={`Авторизуйтесь\nчерез hh.ru`}
                        imageSrc="/images/c2.svg"
                    />
                    <AboutComponent
                        text={`Вакансии подберутся\nавтоматически`}
                        imageSrc="/images/c3.svg"
                    />
                    <AboutComponent
                        text={`Cadra оценивает вакансии\nи выделяет резюме`}
                        imageSrc="/images/c4.svg"
                    />
                    <AboutComponent
                        text={`Отправляет автоотклики\nс сопроводительными письмами`}
                        imageSrc="/images/c5.svg"
                    />
                    <AboutComponent
                        text={`Вы получаете\nоффер`}
                        imageSrc="/images/c6.svg"
                    />
                </Box>
            </Box>
        </section>
    );
};

export default AboutMobile;

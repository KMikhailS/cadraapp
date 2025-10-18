import type {FunctionComponent} from "react";
import { Typography, Box } from "@mui/material";
import AboutComponent from "./AboutComponent.tsx";

export type FrameComponent1111Type = {
    className?: string;
};

const About: FunctionComponent<FrameComponent1111Type> = ({
                                                                           className = "",
                                                                       }) => {
    return (
        <section
            id="how-it-works"
            className={`bg-white self-stretch flex items-center justify-center !pt-0 !pb-[188px] !pl-0 !pr-0 box-border max-w-full text-left text-[64px] text-[#000] font-[Raleway] mq750:!pb-[122px] mq750:box-border ${className}`}
        >
            <Box className="flex flex-col items-center gap-[110px] max-w-full mq750:gap-[55px] mq450:gap-[27px]">
                <Box className="flex items-center justify-center !pt-0 !pb-0 !pl-0 !pr-0 box-border max-w-full">
                    <Typography
                        className="!m-0 relative flex items-center justify-center text-center max-w-full mq750:text-[51px] mq450:text-[38px]"
                        variant="inherit"
                        variantMapping={{ inherit: "h2" }}
                        sx={{ fontWeight: "700" }}
                    >{`Как это работает `}</Typography>
                </Box>
                <section className="self-stretch grid grid-cols-3 gap-y-[62px] gap-x-20 max-w-full text-left text-xl text-[#000] font-[Raleway] mq750:gap-x-10 mq450:gap-y-[31px] mq1050:grid-cols-1">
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
                </section>
            </Box>
        </section>
    );
};

export default About;

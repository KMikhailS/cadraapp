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
            className={`bg-white self-stretch flex items-center justify-center !pt-20 !pb-[188px] !pl-0 !pr-0 box-border max-w-full text-left text-[64px] text-[#000] font-[Raleway] mq750:!pb-[122px] mq750:box-border ${className}`}
        >
            <Box className="flex flex-col items-center gap-[60px] max-w-full mq750:gap-[40px] mq450:gap-[27px]">
                <Box className="flex items-center justify-center !pt-0 !pb-0 !pl-0 !pr-0 box-border max-w-full">
                    <Typography
                        className="!m-0 relative flex items-center justify-center text-center max-w-full mq750:text-[51px] mq450:text-[38px]"
                        variant="inherit"
                        variantMapping={{ inherit: "h2" }}
                        sx={{ fontWeight: "700" }}
                    >{`Как это работает `}</Typography>
                </Box>
                <section className="w-full max-w-[1400px] flex flex-col gap-6 text-left text-xl text-[#000] font-[Raleway]">
                    <AboutComponent
                        text={`Авторизуйтесь через hh.ru`}
                        imageSrc="/images/c1.svg"
                    />
                    <AboutComponent
                        text={`Выберите подходящий тариф`}
                        imageSrc="/images/c2.svg"
                    />
                    <AboutComponent
                        text={`Настройте подбор вакансий`}
                        imageSrc="/images/c3.svg"
                    />
                    <AboutComponent
                        text={`Вакансии подберутся автоматически`}
                        imageSrc="/images/c4.svg"
                    />
                    <AboutComponent
                        text={`Нажмите отпрвить отклики`}
                        imageSrc="/images/c5.svg"
                    />
                    <AboutComponent
                        text={`Вы получаете оффер`}
                        imageSrc="/images/c6.svg"
                    />
                </section>
            </Box>
        </section>
    );
};

export default About;

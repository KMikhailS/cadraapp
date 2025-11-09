import type {FunctionComponent} from "react";
import { Typography, Box, Button } from "@mui/material";
import Component2 from "./Component2";
import {useNavigate} from "react-router";
import {AuthService} from "../../services/auth.service.ts";

export type TestimonialsViewType = {
    className?: string;
    prop?: string;
    prop1?: string;
    prop12?: string;
    cadra?: string;
    cadra1?: string;
    boxPadding?: string;
    boxPadding1?: string;
    boxGap?: string;
    boxGap1?: string;
    ellipseBoxBackgroundColor?: string;
    ellipseBoxBackgroundColor1?: string;
    cadraHeight?: string;
    cadraHeight1?: string;
};

const TestimonialsView = ({
                              className = "",
                              prop,
                              prop1,
                              prop12,
                              cadra,
                              cadra1,
                              boxPadding,
                              boxPadding1,
                              boxGap,
                              boxGap1,
                              ellipseBoxBackgroundColor,
                              ellipseBoxBackgroundColor1,
                              cadraHeight,
                              cadraHeight1,
                          }: TestimonialsViewType) => {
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
        <section
            className={`self-stretch flex items-center justify-center !pt-0 !pb-[22px] !pl-[15px] !pr-3.5 box-border max-w-full text-left text-xl text-[#000] font-[Raleway] ${className}`}
        >
            <Box className="flex-1 flex flex-col items-center gap-6 max-w-full">
                <Box className="w-full flex items-center justify-center !pt-0 !pb-0 !pl-0 !pr-0">
                    <Typography
                        className="!m-0 relative"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "700" }}
                    >
                        Отзывы
                    </Typography>
                </Box>
                <Box className="w-[364px] rounded-[15px] bg-[#fafafa] flex flex-col items-start !pt-[19px] !pb-[54px] !pl-[25px] !pr-[25px] box-border gap-[19px] max-w-full text-base text-gray-02-10">
                    <Box className="w-[364px] h-[244px] relative rounded-[15px] bg-[#fafafa] hidden max-w-full" />
                    <Box className="flex flex-col items-start gap-[13px]">
                        <Box className="flex items-start gap-2">
                            <Box className="h-12 w-12 relative">
                                <Box className="absolute top-[0px] left-[0px] rounded-[50%] bg-[#cdf590] w-full h-full z-[1]" />
                                <div className="absolute top-[15px] left-[13px] font-semibold inline-block min-w-[22px] z-[2]">
                                    ИЗ
                                </div>
                            </Box>
                            <Box className="flex flex-col items-start !pt-3 !pb-0 !pl-0 !pr-0 text-xl text-[#000]">
                                <Typography
                                    className="!m-0 relative z-[1]"
                                    variant="inherit"
                                    variantMapping={{ inherit: "h3" }}
                                    sx={{ fontWeight: "700" }}
                                >
                                    Игорь Замышляев
                                </Typography>
                            </Box>
                        </Box>
                        <Box className="flex items-center gap-1 z-[1]">
                            {[...Array(5)].map((_, index) => (
                                <img
                                    key={index}
                                    className="w-[26px] h-[26px]"
                                    loading="lazy"
                                    alt="star"
                                    src="/images/star-5.png"
                                />
                            ))}
                        </Box>
                    </Box>
                    <Box className="self-stretch h-[65px] flex items-start !pt-0 !pb-0 !pl-[5px] !pr-1.5 box-border text-[11px] text-[#000]">
                        <div className="self-stretch flex-1 relative font-light whitespace-pre-wrap flex items-center z-[1]">
                            Меня впечатлило, как сервис умно фильтрует вакансии. Никакого
                            спама и неподходящих предложений только то, что действительно
                            соответствует моему опыту. Удобно, что можно нажать одну кнопку и
                            быстро найти новую работу.
                        </div>
                    </Box>
                </Box>
                <Component2
                    boxPadding={boxPadding}
                    boxGap={boxGap}
                    ellipseBoxBackgroundColor={ellipseBoxBackgroundColor}
                    prop={prop}
                    prop1=" Елена Соколова"
                    cadra={cadra}
                    cadraHeight={cadraHeight}
                />
                <Component2
                    boxPadding={boxPadding1}
                    boxGap={boxGap1}
                    ellipseBoxBackgroundColor={ellipseBoxBackgroundColor1}
                    prop={prop1}
                    prop1={prop12}
                    cadra={cadra1}
                    cadraHeight={cadraHeight1}
                />
                <Box className="w-[364px] rounded-[10px] bg-[#fafafa] flex items-start flex-wrap content-start !pt-3.5 !pb-[13px] !pl-3.5 !pr-3.5 box-border gap-[21px] max-w-full">
                    <Box className="h-[61px] w-[364px] relative rounded-[10px] bg-[#fafafa] hidden max-w-full" />
                    {/*<Button*/}
                    {/*    className="h-[34px] flex-1 !pt-2.5 !pb-2.5 !pl-[38px] !pr-6 box-border min-w-[100px] z-[1]"*/}
                    {/*    disableElevation*/}
                    {/*    variant="contained"*/}
                    {/*    sx={{*/}
                    {/*        textTransform: "none",*/}
                    {/*        color: "#fff",*/}
                    {/*        fontSize: "12",*/}
                    {/*        background: "#004dff",*/}
                    {/*        borderRadius: "10px",*/}
                    {/*        "&:hover": { background: "#004dff" },*/}
                    {/*        height: 34,*/}
                    {/*    }}*/}
                    {/*>*/}
                    {/*    Другие отзывы*/}
                    {/*</Button>*/}
                    <Button
                        onClick={handleFindJobClick}
                        className="h-[34px] flex-1 !pt-2.5 !pb-2.5 !pl-[31px] !pr-[31px] box-border min-w-[100px] z-[1]"
                        disableElevation
                        variant="contained"
                        sx={{
                            textTransform: "none",
                            color: "#fff",
                            fontSize: "12",
                            background: "#004dff",
                            borderRadius: "10px",
                            "&:hover": { background: "#004dff" },
                            height: 34,
                        }}
                    >
                        Оставить отзыв
                    </Button>
                </Box>
            </Box>
        </section>
    );
};

export default TestimonialsView as FunctionComponent<TestimonialsViewType>;

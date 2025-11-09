import type {FunctionComponent} from "react";
import { Box, Typography } from "@mui/material";

export type AiSuggestionsType = {
    className?: string;
};

const AiSuggestions = ({ className = "" }: AiSuggestionsType) => {
    return (
        <section
            className={`flex items-start !pt-0 !pb-[23px] !pl-[35px] !pr-[35px] box-border max-w-full text-left text-xl text-[#000] font-[Raleway] ${className}`}
        >
            <Box className="flex flex-col items-start gap-11 max-w-full">
                <Box className="w-[323px] shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 flex flex-col items-start !pt-[15px] !pb-0 !pl-[22px] !pr-[11px] box-border gap-[19px] max-w-full">
                    <Box className="w-[323px] h-[275px] relative shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 hidden max-w-full" />
                    <Box className="w-[248px] h-[111px] relative shadow-[0px_0px_2px_rgba(0,_0,_0,_0.25)] rounded-t-[15px] rounded-b-none bg-gray-02-10 hidden" />
                    <Box className="self-stretch flex flex-col items-start gap-3">
                        <Typography
                            className="!m-0 relative z-[1]"
                            variant="inherit"
                            variantMapping={{ inherit: "h3" }}
                            sx={{ fontWeight: "700" }}
                        >{`ИИ подберет вакансии `}</Typography>
                        <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-px !pr-0 text-base">
                            <div className="h-[95px] flex-1 relative font-light whitespace-pre-wrap inline-block z-[1]">
                                ИИ проанализирует ваше резюме и подберёт релевантные вакансии.
                                <br />
                                Можно всё настроить самому по зарплате, опыту, графику, формату
                                и ключевым словам.
                            </div>
                        </Box>
                    </Box>
                    <Box className="self-stretch h-[111px] flex items-start !pt-0 !pb-0 !pl-5 !pr-[22px] box-border">
                        <Box className="w-[248px] shadow-[0px_0px_2px_rgba(0,_0,_0,_0.25)] rounded-t-[15px] rounded-b-none bg-gray-02-10 flex flex-col items-start !pt-[7px] !pb-1.5 !pl-2 !pr-1.5 box-border relative gap-1.5 z-[2]">
                            <Box className="w-[248px] h-[111px] relative shadow-[0px_0px_2px_rgba(0,_0,_0,_0.25)] rounded-t-[15px] rounded-b-none bg-gray-02-10 hidden z-[0]" />
                            <Box className="w-32 h-[7px] absolute !!m-[0 important] top-[33px] right-[17px] rounded-[10px] bg-[#efefef] z-[3]" />
                            <Box className="self-stretch flex items-end justify-between gap-5">
                                <Box className="w-20 flex flex-col items-start gap-[4.5px]">
                                    <Typography
                                        className="!m-0 relative z-[3]"
                                        variant="inherit"
                                        variantMapping={{ inherit: "h3" }}
                                        sx={{ fontWeight: "700" }}
                                    >
                                        Резюме
                                    </Typography>
                                    <Box className="self-stretch h-[7px] relative rounded-[10px] bg-[#cdf590] z-[3]" />
                                    <Box className="w-[34px] h-[7px] relative rounded-[10px] bg-[#efefef] z-[3]" />
                                </Box>
                                <Box className="w-[99px] flex flex-col items-start justify-end !pt-0 !pb-[3px] !pl-0 !pr-0 box-border">
                                    <Box className="self-stretch flex items-start justify-between gap-5">
                                        <img
                                            className="h-8 w-8 relative z-[4]"
                                            alt=""
                                            src="/Stars1.svg"
                                        />
                                        <img
                                            className="h-8 w-8 relative z-[4]"
                                            alt=""
                                            src="/Stars1.svg"
                                        />
                                    </Box>
                                </Box>
                            </Box>
                            <Box className="w-[137px] h-[7px] absolute !!m-[0 important] top-[46px] right-[11px] rounded-[10px] bg-[#efefef] z-[3]" />
                            <Box className="w-[229px] h-[7px] relative rounded-[10px] bg-[#efefef] z-[3]" />
                            <Box className="self-stretch h-[7px] relative rounded-[10px] bg-[#cdf590] z-[3]" />
                            <Box className="w-[229px] h-[7px] relative rounded-[10px] bg-[#efefef] z-[3]" />
                            <Box className="w-[49px] h-8 absolute !!m-[0 important] top-[33px] left-[54px]">
                                <Box className="absolute top-[13px] left-[0px] rounded-[10px] bg-[#efefef] w-[34px] h-[7px] z-[3]" />
                                <img
                                    className="absolute top-[0px] left-[17px] w-8 h-8 z-[4]"
                                    alt=""
                                    src="/Stars1.svg"
                                />
                            </Box>
                            <img
                                className="w-8 h-8 absolute !!m-[0 important] bottom-[7px] left-[26px] z-[4]"
                                loading="lazy"
                                alt=""
                                src="/Stars1.svg"
                            />
                            <img
                                className="w-8 h-8 absolute !!m-[0 important] right-[40px] bottom-[6px] z-[4]"
                                alt=""
                                src="/Stars1.svg"
                            />
                            <Box className="self-stretch h-[7px] relative rounded-[10px] bg-[#cdf590] z-[3]" />
                            <img
                                className="w-8 h-8 absolute !!m-[0 important] bottom-[20px] left-[107px] z-[4]"
                                alt=""
                                src="/Stars1.svg"
                            />
                        </Box>
                    </Box>
                </Box>
                <Box className="w-[323px] h-[251px] shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 flex flex-col items-end !pt-[21px] !pb-0 !pl-[18px] !pr-[22px] box-border gap-2 max-w-full">
                    <Box className="w-[323px] h-[251px] relative shadow-[0px_0px_4px_rgba(0,_0,_0,_0.25)] rounded-[15px] bg-gray-02-10 hidden max-w-full" />
                    <Box className="self-stretch flex flex-col items-start gap-[15px]">
                        <Typography
                            className="!m-0 relative z-[1]"
                            variant="inherit"
                            variantMapping={{ inherit: "h3" }}
                            sx={{ fontWeight: "700" }}
                        >
                            Отправим отклики за вас
                        </Typography>
                        <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-[7px] !pr-0 text-base">
                            <div className="h-[95px] flex-1 relative font-light inline-block z-[1]">
                                Вы больше не тратите время на отклики. Cadra отправляет до 200
                                заявок в день, адаптирует резюме, пишет письма и показывает
                                результат
                            </div>
                        </Box>
                    </Box>
                    <Box className="flex items-start justify-end !pt-0 !pb-0 !pl-2.5 !pr-2.5">
                        <Box className="w-[249px] shadow-[0px_0px_2px_rgba(0,_0,_0,_0.25)] rounded-t-[15px] rounded-b-none bg-gray-02-10 flex flex-col items-start !pt-[11px] !pb-[9px] !pl-0 !pr-0 box-border relative gap-[9.5px] z-[1]">
                            <Box className="self-stretch h-[89px] relative shadow-[0px_0px_2px_rgba(0,_0,_0,_0.25)] rounded-t-[15px] rounded-b-none bg-gray-02-10 hidden z-[0]" />
                            <Box className="flex items-start !pt-0 !pb-0 !pl-[11px] !pr-[11px]">
                                <Typography
                                    className="!m-0 relative z-[2]"
                                    variant="inherit"
                                    variantMapping={{ inherit: "h3" }}
                                    sx={{ fontWeight: "700" }}
                                >
                                    Статистика
                                </Typography>
                            </Box>
                            <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-px !pr-0">
                                <Box className="h-0.5 flex-1 relative rounded-[10px] bg-[#efefef] z-[2]" />
                            </Box>
                            <Box className="self-stretch h-0.5 relative rounded-[10px] bg-[#efefef] z-[2]" />
                            <Box className="self-stretch h-0.5 relative rounded-[10px] bg-[#efefef] z-[2]" />
                            <Box className="self-stretch h-0.5 relative rounded-[10px] bg-[#efefef] z-[2]" />
                            <img
                                className="w-[34px] h-[68px] absolute !!m-[0 important] right-[65px] bottom-[0px] z-[3]"
                                loading="lazy"
                                alt=""
                                src="/Stats-Rect.svg"
                            />
                            <Box className="w-[34px] h-[22px] absolute !!m-[0 important] bottom-[0px] left-[62px] rounded-t-[5px] rounded-b-none bg-[#ff0000] z-[3]" />
                            <Box className="w-[34px] h-11 absolute !!m-[0 important] bottom-[0px] left-[106px] rounded-t-[5px] rounded-b-none bg-[#004dff] z-[3]" />
                        </Box>
                    </Box>
                </Box>
            </Box>
        </section>
    );
};

export default AiSuggestions as FunctionComponent<AiSuggestionsType>;

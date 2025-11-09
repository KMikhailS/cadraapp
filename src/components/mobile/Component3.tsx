import type {FunctionComponent} from "react";
import { Box, Typography } from "@mui/material";
import {useNavigate} from "react-router";
import {AuthService} from "../../services/auth.service.ts";

export type Component3Type = {
    className?: string;
};

const Component3 = ({ className = "" }: Component3Type) => {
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
            className={`!mb-[23px] flex flex-col items-center !pt-0 !pb-0 !pl-[41px] !pr-[41px] box-border max-w-full text-left text-base text-white font-[Raleway] ${className}`}
        >
            <Box className="w-[393px] flex-1 rounded-tl-none rounded-tr-[120px] rounded-br-none rounded-bl-[120px] bg-[#004dff] flex flex-col items-start !pt-[18px] !pb-[161px] !pl-[38px] !pr-[38px] box-border relative gap-10">
                <Box className="w-[393px] h-[506px] relative rounded-tl-none rounded-tr-[120px] rounded-br-none rounded-bl-[120px] bg-[#004dff] hidden max-w-full z-[0]" />
                <Box className="flex items-start !pt-0 !pb-0 !pl-3.5 !pr-3.5 text-[32px] text-white">
                    <Box className="flex flex-col items-start gap-[17px]">
                        <Box className="w-[278px] flex items-start !pt-0 !pb-0 !pl-0.5 !pr-0.5 box-border">
                            <Box className="flex-1 flex items-start">
                                <Box className="h-[76px] flex-1 relative">
                                    <Box className="absolute top-[37px] left-[164px] rounded-[10px] bg-[#a5ff05] w-[88px] h-[39px] z-[1]" />
                                    <Typography
                                        className="!m-0 absolute top-[0px] left-[0px] flex items-center w-full h-full z-[2]"
                                        variant="inherit"
                                        variantMapping={{ inherit: "h2" }}
                                        sx={{ fontWeight: "700" }}
                                    >
                    <span className="w-full">
                      <Typography
                          className="whitespace-pre-wrap"
                          variant="inherit"
                          variantMapping={{ inherit: "span" }}
                      >{`Найдем за вас работу на  `}</Typography>
                      <Typography
                          className="text-[#000]"
                          variant="inherit"
                          variantMapping={{ inherit: "span" }}
                      >
                        hh.ru
                      </Typography>
                    </span>
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                        <div className="w-[289px] h-[30px] relative text-xs font-[Raleway] text-white inline-block shrink-0 z-[1]">
                            Поможем вам попасть в лучшие компании подберем вакансии, напишем
                            письма и отправим отклики.
                        </div>
                    </Box>
                </Box>
                <Box className="w-64 flex items-start !pt-0 !pb-0 !pl-3 !pr-3 box-border text-xs font-[Raleway] text-white">
                    <Box className="flex-1 flex flex-col items-start gap-4">
                        <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-px !pr-0.5">
                            <Box className="h-[30px] flex-1 relative">
                                <Box className="flex items-center">
                                    {[
                                        "/images/avatar1.png",
                                        "/images/avatar2.png",
                                        "/images/avatar3.png",
                                        "/images/avatar4.png",
                                        "/images/avatar5.png",
                                        "/images/avatar6.png",
                                        "/images/avatar7.png",
                                        "/images/avatar8.png",
                                        "/images/avatar9.png",
                                        "/images/avatar10.png"
                                    ].map((src, index) => (
                                        <Box
                                            key={index}
                                            className="w-[30px] h-[30px] rounded-full border-white border-[1px] overflow-hidden bg-gray-200 flex-shrink-0"
                                            sx={{
                                                marginLeft: index > 0 ? '-10px' : '0',
                                                zIndex: 10 - index
                                            }}
                                        >
                                            <img
                                                src={src}
                                                alt=""
                                                className="w-full h-full object-cover"
                                            />
                                        </Box>
                                    ))}
                                </Box>
                            </Box>
                        </Box>
                        <div className="w-[232px] h-7 relative text-white inline-block z-[1]">
                            Уже свыше 1000 человек получили
                            <br />
                            новую работу через наш сервис
                        </div>
                    </Box>
                </Box>
                <button
                    className="w-[306px] h-[50px] rounded-[9px] bg-[#000] flex items-center justify-center box-border relative gap-3.5 z-[1] font-[Raleway] text-white cursor-pointer border-0"
                    onClick={handleFindJobClick}
                    style={{ pointerEvents: 'auto' }}
                >
                    <span className="text-white whitespace-nowrap" style={{ pointerEvents: 'none' }}>
                        Найти работу
                    </span>
                    <img
                        className="w-[15px] h-[14.7px]"
                        loading="lazy"
                        alt=""
                        src="/images/arrow.png"
                        style={{ pointerEvents: 'none' }}
                    />
                </button>
                <img
                    className="w-[200px] absolute !!m-[0 important] right-[-20px] bottom-0 max-h-full object-cover z-[2] shrink-0"
                    alt=""
                    src="/images/girl-2.png"
                />
                <Box className="w-[190px] h-[79px] absolute !!m-[0 important] bottom-[16px] left-[-76px] [backdrop-filter:blur(4px)] rounded-[10px] bg-[rgba(60,96,255,0.5)] border-gray-02-10 border-solid border-[2px] box-border z-[3]" />
                <Typography
                    className="!!m-[0 important] h-[23px] absolute bottom-[55px] left-[-121px] inline-block text-white z-[4]"
                    variant="inherit"
                    variantMapping={{ inherit: "h3" }}
                    sx={{ fontWeight: "700", fontSize: "20px" }}
                >
                    Front-end разработчик
                </Typography>
                <Box className="w-[267px] !!m-[0 important] absolute right-[0px] bottom-[16px] flex items-end !pt-[18px] !pb-[19px] !pl-[11px] !pr-[11px] box-border">
                    <Box className="h-full w-[308px] absolute !!m-[0 important] top-[0px] right-[-41px] bottom-[0px] [backdrop-filter:blur(4px)] rounded-[10px] bg-[rgba(60,96,255,0.5)] border-gray-02-10 border-solid border-[2px] box-border z-[3] shrink-0" />
                    <div className="h-[19px] relative text-white inline-block z-[6] shrink-0">{`от 300 000 Р в месяц на руки `}</div>
                    <Box className="flex flex-col items-start justify-end !pt-0 !pb-[19px] !pl-0 !pr-0 !ml-[-222px] relative shrink-0 text-xl text-white">
                        <Typography
                            className="!m-0 h-[23px] relative text-white inline-block z-[5]"
                            variant="inherit"
                            variantMapping={{ inherit: "h3" }}
                            sx={{ fontWeight: "700" }}
                        >
                            Front-end разработчик
                        </Typography>
                    </Box>
                </Box>
                <div className="h-[19px] absolute !!m-[0 important] bottom-[35px] left-[-116px] text-white inline-block z-[4]">{`от 300 000 Р в месяц на руки `}</div>
            </Box>
        </section>
    );
};

export default Component3 as FunctionComponent<Component3Type>;

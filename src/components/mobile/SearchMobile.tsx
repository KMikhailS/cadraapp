import type {FunctionComponent} from "react";
import { Typography, Box } from "@mui/material";
import HamburgerMenu from "./HamburgerMenu";
import ResumeCardMobile from "./ResumeCardMobile";
import type { UserInfo } from "../../types/auth.types";

export type SearchType = {
    className?: string;
    userInfo?: UserInfo;
};

const SearchMobile: FunctionComponent<SearchType> = ({ className = "", userInfo }) => {
    return (
        <Box
            className={`w-full bg-[#fff] max-w-full overflow-hidden flex flex-col items-center !pt-[88px] !pb-[312px] box-border gap-6 leading-[normal] tracking-[normal] text-center text-xl text-[#53b7a9] font-['Nunito_Sans'] ${className}`}
        >
            <Box className="absolute top-[20px] left-[20px]">
                <HamburgerMenu />
            </Box>
            <section className="w-full max-w-[393px] flex flex-col items-center !pt-0 !pb-[84px] box-border gap-[27px] text-center text-[32px] text-[#000] font-[Raleway]">
                <Box className="flex flex-col items-center gap-[15px]">
                    <Typography
                        className="!m-0 relative"
                        variant="inherit"
                        variantMapping={{ inherit: "h1" }}
                        sx={{ fontWeight: "700", letterSpacing: "0.3px" }}
                    >
                        Поиск
                    </Typography>
                </Box>
                {userInfo?.resumes && userInfo.resumes.length > 0 ? (
                    userInfo.resumes.map((resume) => (
                        <ResumeCardMobile key={resume.id} resume={resume} />
                    ))
                ) : (
                    <Box className="w-full max-w-[350px] rounded-[30px] bg-[#fff] border-[#004dff] border-solid border-[1px] box-border flex items-center justify-center !py-7 !px-[20px]">
                        <Typography
                            className="!m-0 relative text-center"
                            variant="inherit"
                            variantMapping={{ inherit: "p" }}
                            sx={{ fontWeight: "400", letterSpacing: "0.3px", fontSize: "15px" }}
                        >
                            У вас нет резюме на hh.ru
                        </Typography>
                    </Box>
                )}
            </section>
            {/*<Box className="flex items-start !pt-0 !pb-0 !pl-[23px] !pr-[17px]">*/}
            {/*    <Box className="h-2 w-[310px] relative rounded-[30px] bg-[#d9d9d9]">*/}
            {/*        <Box className="absolute top-[0px] left-[0px] rounded-[30px] bg-[#d9d9d9] w-full h-full hidden" />*/}
            {/*        <Box className="absolute top-[0px] left-[0px] rounded-[30px] bg-[#009580] w-[162px] h-2 z-[1]" />*/}
            {/*    </Box>*/}
            {/*</Box>*/}
            {/*<Box className="flex items-start !pt-0 !pb-0 !pl-[147px] !pr-[107px]">*/}
            {/*    <Typography*/}
            {/*        className="!m-0 relative"*/}
            {/*        variant="inherit"*/}
            {/*        variantMapping={{ inherit: "h3" }}*/}
            {/*        sx={{ fontWeight: "700", letterSpacing: "0.3px" }}*/}
            {/*    >*/}
            {/*        50 из 100*/}
            {/*    </Typography>*/}
            {/*</Box>*/}
        </Box>
    );
};

export default SearchMobile;

import type {FunctionComponent} from "react";
import { Button, Typography, Box } from "@mui/material";

export type SearchType = {
    className?: string;
};

const Search: FunctionComponent<SearchType> = ({ className = "" }) => {
    return (
        <Box
            className={`w-[393px] bg-[#fff] max-w-full overflow-hidden flex flex-col items-start !pt-[88px] !pb-[312px] !pl-[22px] !pr-[21px] box-border gap-6 leading-[normal] tracking-[normal] text-left text-xl text-[#53b7a9] font-['Nunito_Sans'] ${className}`}
        >
            <section className="self-stretch h-[369px] flex flex-col items-start !pt-0 !pb-[84px] !pl-0 !pr-0 box-border gap-[27px] max-w-full text-left text-[32px] text-[#000] font-[Raleway]">
                <Box className="flex items-start !pt-0 !pb-0 !pl-5 !pr-5">
                    <Box className="flex flex-col items-start gap-[15px]">
                        <Button
                            className="h-[26px] relative"
                            disableElevation
                            variant="text"
                            sx={{ borderRadius: "0px 0px 0px 0px", height: 26 }}
                        />
                        <Box className="w-[206px] flex items-start justify-end">
                            <Typography
                                className="!m-0 relative"
                                variant="inherit"
                                variantMapping={{ inherit: "h1" }}
                                sx={{ fontWeight: "700", letterSpacing: "0.3px" }}
                            >
                                Поиск
                            </Typography>
                        </Box>
                    </Box>
                </Box>
                <Box className="self-stretch flex-1 rounded-[30px] bg-[#fff] border-[#004dff] border-solid border-[1px] box-border flex flex-col items-start !pt-[25px] !pb-7 !pl-[54px] !pr-[43px] gap-[39px] max-w-full text-xl">
                    <Box className="w-[350px] h-[180px] relative rounded-[30px] bg-[#fff] border-[#004dff] border-solid border-[1px] box-border hidden max-w-full" />
                    <Typography
                        className="!m-0 relative whitespace-nowrap z-[1]"
                        variant="inherit"
                        variantMapping={{ inherit: "h3" }}
                        sx={{ fontWeight: "700", letterSpacing: "0.3px" }}
                    >
                        Менеджер по продажам
                    </Typography>
                    <Button
                        className="self-stretch h-[60px] !pt-[18px] !pb-[19px] !pl-[58px] !pr-14 box-border z-[1]"
                        disableElevation
                        variant="contained"
                        sx={{
                            textTransform: "none",
                            color: "#fff",
                            fontSize: "20",
                            background: "#004dff",
                            borderRadius: "20px",
                            "&:hover": { background: "#004dff" },
                            height: 60,
                        }}
                    >
                        Откликнуться
                    </Button>
                </Box>
            </section>
            <Box className="flex items-start !pt-0 !pb-0 !pl-[23px] !pr-[17px]">
                <Box className="h-2 w-[310px] relative rounded-[30px] bg-[#d9d9d9]">
                    <Box className="absolute top-[0px] left-[0px] rounded-[30px] bg-[#d9d9d9] w-full h-full hidden" />
                    <Box className="absolute top-[0px] left-[0px] rounded-[30px] bg-[#009580] w-[162px] h-2 z-[1]" />
                </Box>
            </Box>
            <Box className="flex items-start !pt-0 !pb-0 !pl-[147px] !pr-[107px]">
                <Typography
                    className="!m-0 relative"
                    variant="inherit"
                    variantMapping={{ inherit: "h3" }}
                    sx={{ fontWeight: "700", letterSpacing: "0.3px" }}
                >
                    50 из 100
                </Typography>
            </Box>
        </Box>
    );
};

export default Search;

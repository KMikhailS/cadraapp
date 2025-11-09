import type {FunctionComponent} from "react";
import { Box } from "@mui/material";
import Component1 from "./Component1";

export type QuestionsLayoutType = {
    className?: string;
    prop?: string;
    prop1?: string;
    hhru?: string;
    hhru1?: string;
    boxPadding?: string;
    boxPadding1?: string;
    boxGap?: string;
    boxGap1?: string;
};

const QuestionsLayout = ({
                             className = "",
                             prop,
                             prop1,
                             hhru,
                             hhru1,
                             boxPadding,
                             boxPadding1,
                             boxGap,
                             boxGap1,
                         }: QuestionsLayoutType) => {
    return (
        <section
            className={`self-stretch flex items-start !pt-0 !pb-7 !pl-[18px] !pr-[11px] box-border max-w-full text-left text-[11px] text-[#000] font-[Raleway] ${className}`}
        >
            <Box className="flex-1 flex flex-col items-start gap-[15px] max-w-full">
                <header className="w-[364px] rounded-[10px] bg-[#fafafa] flex flex-col items-start !pt-[13px] !pb-[18px] !pl-5 !pr-[18px] box-border relative gap-[11px] max-w-full text-left text-[11px] text-[#000] font-[Raleway]">
                    <Box className="w-[364px] h-[120px] relative rounded-[10px] bg-[#fafafa] hidden max-w-full z-[0]" />
                    <div className="w-[310px] relative font-semibold flex items-center z-[1]">
                        Сколько времени занимает отправка автооткликов и есть ли ограничения
                        ?
                    </div>
                    <div className="relative font-light z-[1]">
                        Отклик уходит за 5 секунд. hh.ru ограничивает отправку, не больше
                        200 откликов в день. Мы соблюдаем этот лимит: когда он достигается,
                        автоотклики продолжаются на следующий день.
                    </div>
                    <img
                        className="w-[15px] h-[15px] absolute !!m-[0 important] top-[13px] right-[12px] z-[1]"
                        loading="lazy"
                        alt=""
                        src="/Polygon-8.svg"
                    />
                </header>
                <Box className="w-[364px] rounded-[10px] bg-[#fafafa] flex flex-col items-start !pt-[19px] !pb-[31px] !pl-5 !pr-[18px] box-border relative gap-[18px] max-w-full">
                    <Box className="w-[364px] h-[120px] relative rounded-[10px] bg-[#fafafa] hidden max-w-full z-[0]" />
                    <div className="relative font-semibold z-[1]">
                        Не заблокируют ли мой аккаунт на hh.ru за автоотклики?
                    </div>
                    <img
                        className="w-[15px] h-[15px] absolute !!m-[0 important] top-[14px] right-[11px] z-[1]"
                        loading="lazy"
                        alt=""
                        src="/Polygon-8.svg"
                    />
                    <div className="relative font-light z-[1]">
                        Cadra — официальный партнёр hh.ru. Мы полностью соблюдаем правила
                        площадки, поэтому блокировок и сбоев с откликами не бывает.
                    </div>
                </Box>
                <Box className="self-stretch flex flex-col items-start gap-[15px] max-w-full">
                    <Box className="w-[364px] rounded-[10px] bg-[#fafafa] flex flex-col items-start !pt-[19px] !pb-[22px] !pl-5 !pr-[18px] box-border relative gap-3.5 max-w-full">
                        <Box className="w-[364px] h-[120px] relative rounded-[10px] bg-[#fafafa] hidden max-w-full z-[0]" />
                        <div className="w-[300px] relative font-semibold flex items-center z-[1]">{`Видят ли работодатели, что отклики отправлены через сервис, а не вручную? `}</div>
                        <img
                            className="w-[15px] h-[15px] absolute !!m-[0 important] top-[17px] right-[11px] z-[1]"
                            loading="lazy"
                            alt=""
                            src="/Polygon-8.svg"
                        />
                        <div className="relative font-light z-[1]">
                            Работодатель не видит, как был отправлен отклик — вручную или
                            через Cadra. Сервис отправляет отклики от вашего имени, без
                            каких-либо отметок со стороны hh.ru.
                        </div>
                    </Box>
                    <Component1
                        boxPadding={boxPadding}
                        boxGap={boxGap}
                        prop={prop}
                        hhru={hhru}
                    />
                    <Component1
                        boxPadding={boxPadding1}
                        boxGap={boxGap1}
                        prop={prop1}
                        hhru={hhru1}
                    />
                </Box>
            </Box>
        </section>
    );
};

export default QuestionsLayout as FunctionComponent<QuestionsLayoutType>;

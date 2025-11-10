import type { FunctionComponent } from "react";
import { useState } from "react";
import { Box } from "@mui/material";

export type QuestionsLayoutType = {
    className?: string;
};

type Question = {
    question: string;
    answer: string;
};

const questions: Question[] = [
    {
        question: "Сколько времени занимает отправка автооткликов и есть ли ограничения?",
        answer: "Отклик уходит за 5 секунд. hh.ru ограничивает отправку, не больше 200 откликов в день. Мы соблюдаем этот лимит: когда он достигается, автоотклики продолжаются на следующий день."
    },
    {
        question: "Не заблокируют ли мой аккаунт на hh.ru за автоотклики?",
        answer: "Cadra — официальный партнёр hh.ru. Мы полностью соблюдаем правила площадки, поэтому блокировок и сбоев с откликами не бывает."
    },
    {
        question: "Видят ли работодатели, что отклики отправлены через сервис, а не вручную?",
        answer: "Работодатель не видит, как был отправлен отклик — вручную или через Cadra. Сервис отправляет отклики от вашего имени, без каких-либо отметок со стороны hh.ru."
    },
    {
        question: "Можно ли настроить, на какие вакансии отправлять отклики?",
        answer: "Да, вы можете настроить фильтры по должности, зарплате, опыту работы и другим параметрам. Cadra будет отправлять отклики только на те вакансии, которые соответствуют вашим критериям."
    },
    {
        question: "Как быстро начинают приходить приглашения на собеседования?",
        answer: "Обычно первые отклики от работодателей приходят в течение 1-3 дней после запуска автооткликов. Скорость зависит от вашего резюме и текущего спроса на рынке труда."
    }
];

const QuestionCard = ({ question, answer, isOpen, onToggle }: Question & { isOpen: boolean; onToggle: () => void }) => {
    return (
        <Box className="w-[364px] rounded-[10px] bg-[#fafafa] flex flex-col items-start !pt-[19px] !pb-[22px] !pl-5 !pr-[18px] box-border relative gap-[15px] max-w-full">
            <Box className="w-[364px] h-[120px] relative rounded-[10px] bg-[#fafafa] hidden max-w-full z-[0]" />
            {/* Clickable question header - click anywhere to toggle */}
            <div
                className="relative font-semibold z-[1] pr-6 cursor-pointer w-full"
                onClick={onToggle}
            >
                {question}
            </div>
            <img
                className="w-[12px] h-[12px] absolute !!m-[0 important] top-[17px] right-[11px] z-[2] cursor-pointer pointer-events-none"
                style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                loading="lazy"
                alt={isOpen ? "Свернуть" : "Развернуть"}
                src="/images/polygon.png"
            />
            {isOpen && (
                <div className="relative font-light z-[1]">
                    {answer}
                </div>
            )}
        </Box>
    );
};

const QuestionsLayout = ({ className = "" }: QuestionsLayoutType) => {
    // Track which questions are open (by default all are collapsed)
    const [openQuestions, setOpenQuestions] = useState<Set<number>>(
        new Set()
    );

    const toggleQuestion = (index: number) => {
        setOpenQuestions(prev => {
            const newSet = new Set(prev);
            if (newSet.has(index)) {
                newSet.delete(index);
            } else {
                newSet.add(index);
            }
            return newSet;
        });
    };

    return (
        <section
            className={`self-stretch flex items-center justify-center !pt-0 !pb-7 !pl-[18px] !pr-[11px] box-border max-w-full text-left text-[11px] text-[#000] font-[Raleway] ${className}`}
        >
            <Box className="flex-1 flex flex-col items-center gap-[15px] max-w-full">
                {questions.map((item, index) => (
                    <QuestionCard
                        key={index}
                        question={item.question}
                        answer={item.answer}
                        isOpen={openQuestions.has(index)}
                        onToggle={() => toggleQuestion(index)}
                    />
                ))}
            </Box>
        </section>
    );
};

export default QuestionsLayout as FunctionComponent<QuestionsLayoutType>;

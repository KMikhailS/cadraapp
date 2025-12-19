import { forwardRef, useRef, useImperativeHandle } from "react";
import { Button, Typography, Box } from "@mui/material";
import type { Resume } from "../../types/auth.types";
import { useVacancyProcess } from "../../contexts/VacancyProcessContext";

export interface ResumeCardMobileRef {
    configButtonRef: React.RefObject<HTMLButtonElement | null>;
    responseButtonRef: React.RefObject<HTMLButtonElement | null>;
}

export type ResumeCardMobileProps = {
    resume: Resume;
    // selectedTariff: SelectedTariff | null;
    onConfigure?: () => void;
    onResponses?: () => void;
};

const ResumeCardMobile = forwardRef<ResumeCardMobileRef, ResumeCardMobileProps>(({
    resume,
    // selectedTariff,
    onConfigure,
    onResponses
}, ref) => {
    const configButtonRef = useRef<HTMLButtonElement>(null);
    const responseButtonRef = useRef<HTMLButtonElement>(null);
    const { hasActiveProcess, state } = useVacancyProcess(resume.id);

    useImperativeHandle(ref, () => ({
        configButtonRef,
        responseButtonRef,
    }));

    const getPhaseText = () => {
        switch (state.phase) {
            case 'searching':
                return 'Поиск вакансий';
            case 'applying':
                return `Отправка откликов (${state.currentApplying}/${state.foundVacancies})`;
            case 'completed':
                return 'Отправка завершена';
            case 'error':
                return 'Ошибка';
            default:
                return 'Процесс отправки';
        }
    };

    return (
        <>
            <Box className="w-full max-w-full box-border bg-white rounded-[20px] p-4 flex flex-col">
                {hasActiveProcess && (
                    <Box
                        className="mb-3 flex items-center gap-2 px-3 py-2 rounded-lg"
                        sx={{
                            backgroundColor: state.isPaused ? '#fef3c7' : '#dbeafe',
                            border: state.isPaused ? '1px solid #fbbf24' : '1px solid #60a5fa'
                        }}
                    >
                        {!state.isPaused && (
                            <Box
                                className="w-2 h-2 rounded-full"
                                sx={{
                                    backgroundColor: '#3b82f6',
                                    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                                    '@keyframes pulse': {
                                        '0%, 100%': { opacity: 1 },
                                        '50%': { opacity: 0.5 }
                                    }
                                }}
                            />
                        )}
                        <Typography
                            sx={{
                                fontSize: '14px',
                                color: state.isPaused ? '#92400e' : '#1e40af',
                                fontFamily: 'Raleway',
                                fontWeight: '500'
                            }}
                        >
                            {state.isPaused ? 'Процесс приостановлен' : getPhaseText()}
                        </Typography>
                    </Box>
                )}
                <Typography
                    className="text-[22px] text-black leading-[1.3]"
                    variant="inherit"
                    variantMapping={{ inherit: "h3" }}
                    sx={{ fontFamily: "Raleway", fontWeight: "700", margin: 0, marginTop: "8px", marginBottom: "24px" }}
                >
                    {resume.title}
                </Typography>

                <Box className="flex gap-2 mb-2 w-full">
                    <Button
                        ref={responseButtonRef}
                        className="flex-1 h-11 min-w-0"
                        disableElevation
                        variant="contained"
                        onClick={onResponses}
                        sx={{
                            textTransform: "none",
                            color: "#fff",
                            fontSize: "16px",
                            fontWeight: "500",
                            background: "linear-gradient(90deg, #2563eb 0%, #60a5fa 100%)",
                            borderRadius: "8px",
                            "&:hover": {
                                background: "linear-gradient(90deg, #2563eb 0%, #60a5fa 100%)",
                                opacity: 0.9
                            },
                            height: 44,
                            minWidth: 0,
                        }}
                    >
                        Отклики
                    </Button>

                    <Button
                        ref={configButtonRef}
                        className="flex-1 h-11 min-w-0"
                        disableElevation
                        variant="contained"
                        onClick={onConfigure}
                        sx={{
                            textTransform: "none",
                            color: "#1a1a1a",
                            fontSize: "16px",
                            fontWeight: "500",
                            background: "#e8f4fd",
                            border: "1px solid #cbd5e1",
                            borderRadius: "8px",
                            "&:hover": {
                                background: "#e8f4fd",
                                opacity: 0.9
                            },
                            height: 44,
                            minWidth: 0,
                        }}
                    >
                        Настроить
                    </Button>
                </Box>
            </Box>
        </>
    );
});

ResumeCardMobile.displayName = 'ResumeCardMobile';

export default ResumeCardMobile;

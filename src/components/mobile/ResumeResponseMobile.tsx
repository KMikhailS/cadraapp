import {type FunctionComponent, useState, useEffect} from "react";
import { Typography, Box, Dialog, DialogTitle, DialogContent, Button } from "@mui/material";
import HamburgerMenu from "./HamburgerMenu";
import type { Resume, SelectedTariff } from "../../types/auth.types";
import api from "../../services/api.ts";
import { vacancyProcessingService } from "../../services/vacancyProcessingService.ts";

export type ResumeResponseMobileProps = {
    className?: string;
    resume: Resume;
    selectedTariff: SelectedTariff | null;
    onBack: () => void;
};

const ResumeResponseMobile: FunctionComponent<ResumeResponseMobileProps> = ({
    className = "",
    resume: initialResume,
    selectedTariff,
    onBack
}) => {
    const [resume, setResume] = useState<Resume>(initialResume);
    const [isApplying, setIsApplying] = useState(false);
    const [showDialog, setShowDialog] = useState(false);
    const [progress, setProgress] = useState(0);
    const [phase, setPhase] = useState<'idle' | 'searching' | 'applying' | 'error' | 'no_vacancies' | 'completed'>('idle');
    const [foundVacancies, setFoundVacancies] = useState(0);
    const [currentApplying, setCurrentApplying] = useState(0);
    const [errorMessage, setErrorMessage] = useState('');
    const [appliedVacancies, setAppliedVacancies] = useState(0);
    const [isLoadingVacancies, setIsLoadingVacancies] = useState(false);

    // Process control states
    const [processId, setProcessId] = useState<string | null>(null);
    const [vacancyIds, setVacancyIds] = useState<number[]>([]);
    const [isPaused, setIsPaused] = useState(false);
    const [showCompletionDialog, setShowCompletionDialog] = useState(false);
    const [completionCount, setCompletionCount] = useState(0);

    // Cleanup при размонтировании
    useEffect(() => {
        return () => {
            vacancyProcessingService.cleanup();
        };
    }, []);

    useEffect(() => {
        const fetchVacanciesToApply = async () => {
            if (resume.vacanciesToApply === null || resume.vacanciesToApply === undefined) {
                setIsLoadingVacancies(true);
                try {
                    const response = await api.get(`/me/${resume.id}`);
                    const { vacanciesToApply } = response.data;
                    setResume(prev => ({ ...prev, vacanciesToApply }));
                } catch (error) {
                    console.error('Ошибка при получении данных резюме:', error);
                } finally {
                    setIsLoadingVacancies(false);
                }
            }
        };

        fetchVacanciesToApply();
    }, [resume.id, resume.vacanciesToApply]);

    const availableResponses = selectedTariff?.availableVacanciesForToday ?? 0;

    // Haptic feedback helper
    const triggerHaptic = () => {
        if ('vibrate' in navigator) {
            navigator.vibrate(50);
        }
    };

    const handleApply = async () => {
        if (isApplying || availableResponses === 0 || resume.vacanciesToApply === 0) return;

        triggerHaptic();
        setIsApplying(true);
        setErrorMessage('');

        await vacancyProcessingService.handleApply(resume.id, {
            onSearchStart: () => {
                setProgress(0);
                setPhase('searching');
            },
            onProgressUpdate: (progress, currentApplying) => {
                setProgress(progress);
                setCurrentApplying(currentApplying);
            },
            onPhaseChange: (phase) => {
                setPhase(phase);
                if (phase === 'no_vacancies') {
                    setIsApplying(false);
                    setShowDialog(true);
                } else if (phase === 'completed') {
                    setIsApplying(false);
                }
            },
            onError: (message) => {
                setErrorMessage(message);
                setPhase('error');
                setShowDialog(true);
                setIsApplying(false);
            },
            onCompletion: (count) => {
                setCompletionCount(count);
                setShowCompletionDialog(true);
                setShowDialog(false);
                setIsApplying(false);
            },
            onAppliedVacanciesUpdate: (count) => {
                setAppliedVacancies(count);
            },
            onVacanciesFound: (ids, count) => {
                setFoundVacancies(count);
                setVacancyIds(ids);
            },
            onApplyingStart: (id) => {
                setProcessId(id);
            }
        });
    };

    const handleStop = async () => {
        if (!processId) return;

        triggerHaptic();
        await vacancyProcessingService.handleStop(processId, vacancyIds, resume.id, {
            onPaused: () => {
                setIsPaused(true);
                setIsApplying(false);
            },
            onError: (message) => {
                setErrorMessage(message);
                setPhase('error');
            }
        });
    };

    const handleContinue = async () => {
        if (!processId) return;

        triggerHaptic();
        await vacancyProcessingService.handleContinue(processId, vacancyIds, resume.id, foundVacancies, {
            onProgressUpdate: (progress, currentApplying) => {
                setProgress(progress);
                setCurrentApplying(currentApplying);
            },
            onPhaseChange: (phase) => {
                setPhase(phase);
                if (phase === 'completed') {
                    setIsApplying(false);
                }
            },
            onError: (message) => {
                setErrorMessage(message);
                setPhase('error');
                setShowDialog(true);
            },
            onCompletion: (count) => {
                setCompletionCount(count);
                setShowCompletionDialog(true);
                setShowDialog(false);
                setIsApplying(false);
            },
            onAppliedVacanciesUpdate: (count) => {
                setAppliedVacancies(count);
            },
            onResumed: () => {
                setIsPaused(false);
                setIsApplying(true);
            }
        });
    };

    const handleComplete = async () => {
        if (!processId) return;

        triggerHaptic();
        await vacancyProcessingService.handleComplete(
            processId,
            resume.id,
            appliedVacancies,
            currentApplying,
            {
                onCompletion: (count) => {
                    setCompletionCount(count);
                    setShowCompletionDialog(true);
                    setShowDialog(false);
                },
                onError: (message) => {
                    setErrorMessage(message);
                    setPhase('error');
                }
            }
        );
    };

    return (
        <Box
            className={`w-full bg-[#fafafa] min-h-screen flex flex-col ${className}`}
        >
            <Box className="fixed top-5 left-5 z-50">
                <HamburgerMenu />
            </Box>

            <Box className="flex-1 flex flex-col items-center pt-[68px] pb-6 gap-3">
                <Box className="w-full px-4">
                    <Box
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={onBack}
                    >
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M12.5 15L7.5 10L12.5 5"
                                stroke="#3b82f6"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <Typography
                            className="text-[#3b82f6]"
                            variant="inherit"
                            variantMapping={{ inherit: "span" }}
                            sx={{ fontFamily: "Raleway", fontWeight: "600", fontSize: "16px", margin: 0 }}
                        >
                            Назад
                        </Typography>
                    </Box>
                </Box>

                <Box className="w-full px-4">
                    <Box className="bg-white rounded-[20px] p-4">
                        <Typography
                            className="text-gray-500"
                            variant="inherit"
                            variantMapping={{ inherit: "p" }}
                            sx={{ fontFamily: "Raleway", fontWeight: "400", fontSize: "16px", margin: 0, marginBottom: "8px" }}
                        >
                            Отклики на резюме
                        </Typography>
                        <Typography
                            className="text-black"
                            variant="inherit"
                            variantMapping={{ inherit: "h1" }}
                            sx={{ fontFamily: "Raleway", fontWeight: "700", fontSize: "20px", margin: 0 }}
                        >
                            {resume.title}
                        </Typography>
                    </Box>
                </Box>

                <Box className="w-full px-4">
                    <Box className="bg-white rounded-[20px] p-4 flex flex-col gap-3">
                        <Box className="bg-[#fafafa] rounded-[12px] p-3">
                            <Typography
                                className="text-gray-500"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                                sx={{ fontFamily: "Raleway", fontWeight: "400", fontSize: "14px", margin: 0, marginBottom: "4px" }}
                            >
                                Количество найденных вакансий
                            </Typography>
                            <Typography
                                className="text-black"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                                sx={{ fontFamily: "Raleway", fontWeight: "700", fontSize: "24px", margin: 0 }}
                            >
                                {isLoadingVacancies ? 'Получение вакансий...' : resume.vacanciesToApply}
                            </Typography>
                        </Box>

                        <Box className="bg-[#fafafa] rounded-[12px] p-3">
                            <Typography
                                className="text-gray-500"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                                sx={{ fontFamily: "Raleway", fontWeight: "400", fontSize: "14px", margin: 0, marginBottom: "4px" }}
                            >
                                Доступно откликов сегодня
                            </Typography>
                            <Typography
                                className="text-black"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                                sx={{ fontFamily: "Raleway", fontWeight: "700", fontSize: "24px", margin: 0 }}
                            >
                                {selectedTariff?.availableVacanciesForToday ?? 0}
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                {/* Inline Progress Bar */}
                {phase !== 'idle' && (
                    <Box className="w-full px-4">
                        <Box
                            sx={{
                                position: 'relative',
                                overflow: 'hidden',
                                borderRadius: '20px',
                                height: '80px',
                                backgroundColor: phase === 'completed' ? '#a3e635' :
                                              phase === 'error' ? '#ef4444' :
                                              phase === 'no_vacancies' ? '#fb923c' :
                                              '#F5F5F5'
                            }}
                        >
                            {/* Progress bar for applying phase */}
                            {phase === 'applying' && (
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        bottom: 0,
                                        width: `${progress}%`,
                                        background: 'linear-gradient(to right, #4169E1, #60a5fa)',
                                        transition: 'width 0.5s ease-out'
                                    }}
                                />
                            )}

                            {/* Content */}
                            <Box
                                sx={{
                                    position: 'relative',
                                    height: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: phase === 'applying' ? 'space-between' : 'center',
                                    px: 3
                                }}
                            >
                                {phase === 'searching' && (
                                    <Typography
                                        sx={{
                                            width: '100%',
                                            textAlign: 'center',
                                            color: '#262A41',
                                            fontSize: '18px',
                                            fontWeight: '600',
                                            fontFamily: 'Raleway'
                                        }}
                                    >
                                        Поиск вакансий...
                                    </Typography>
                                )}

                                {phase === 'applying' && (
                                    <>
                                        <Typography
                                            sx={{
                                                color: '#262A41',
                                                fontSize: '20px',
                                                fontWeight: '700',
                                                fontFamily: 'Raleway',
                                                minWidth: '60px'
                                            }}
                                        >
                                            {currentApplying}
                                        </Typography>
                                        <Typography
                                            sx={{
                                                flex: 1,
                                                textAlign: 'center',
                                                color: '#262A41',
                                                fontSize: '18px',
                                                fontWeight: '600',
                                                fontFamily: 'Raleway'
                                            }}
                                        >
                                            Отправка откликов...
                                        </Typography>
                                        <Typography
                                            sx={{
                                                color: '#262A41',
                                                fontSize: '20px',
                                                fontWeight: '700',
                                                fontFamily: 'Raleway',
                                                minWidth: '60px',
                                                textAlign: 'right'
                                            }}
                                        >
                                            {foundVacancies}
                                        </Typography>
                                    </>
                                )}

                                {phase === 'completed' && (
                                    <Typography
                                        sx={{
                                            width: '100%',
                                            textAlign: 'center',
                                            color: '#262A41',
                                            fontSize: '18px',
                                            fontWeight: '600',
                                            fontFamily: 'Raleway'
                                        }}
                                    >
                                        Отправлено откликов: {appliedVacancies}
                                    </Typography>
                                )}

                                {phase === 'no_vacancies' && (
                                    <Typography
                                        sx={{
                                            width: '100%',
                                            textAlign: 'center',
                                            color: '#262A41',
                                            fontSize: '18px',
                                            fontWeight: '600',
                                            fontFamily: 'Raleway'
                                        }}
                                    >
                                        Нет доступных откликов сегодня
                                    </Typography>
                                )}

                                {phase === 'error' && (
                                    <Typography
                                        sx={{
                                            width: '100%',
                                            textAlign: 'center',
                                            color: '#fff',
                                            fontSize: '18px',
                                            fontWeight: '600',
                                            fontFamily: 'Raleway'
                                        }}
                                    >
                                        {errorMessage || 'Произошла ошибка'}
                                    </Typography>
                                )}
                            </Box>
                        </Box>
                    </Box>
                )}

                <Box className="w-full px-4 flex flex-col gap-3">
                    {/* Остановить отправку */}
                    {(isApplying || isPaused) && (
                        <Button
                            onClick={handleStop}
                            disabled={isPaused}
                            fullWidth
                            sx={{
                                textTransform: "none",
                                fontSize: { xs: "16px", sm: "18px" },
                                fontFamily: "Raleway",
                                fontWeight: "600",
                                borderRadius: "20px",
                                padding: { xs: "14px", sm: "16px" },
                                minHeight: "52px",
                                background: isPaused ? "#d1d5db" : "#ff9800",
                                color: isPaused ? "#6b7280" : "#fff",
                                cursor: isPaused ? "not-allowed" : "pointer",
                                "&:hover": {
                                    background: isPaused ? "#d1d5db" : "#fb8c00"
                                },
                                "&:active": {
                                    transform: "scale(0.98)",
                                    transition: "transform 0.1s"
                                },
                                "&:disabled": {
                                    background: "#d1d5db",
                                    color: "#6b7280"
                                }
                            }}
                        >
                            Остановить отправку
                        </Button>
                    )}

                    {/* Запустить отклики / Продолжить */}
                    {(!isApplying || isPaused) && (
                        <Button
                            onClick={isPaused ? handleContinue : handleApply}
                            disabled={!isPaused && (availableResponses === 0 || resume.vacanciesToApply === 0)}
                            fullWidth
                            sx={{
                                textTransform: "none",
                                fontSize: { xs: "16px", sm: "18px" },
                                fontFamily: "Raleway",
                                fontWeight: "600",
                                borderRadius: "20px",
                                padding: { xs: "14px", sm: "16px" },
                                minHeight: "52px",
                                background: (!isPaused && (availableResponses === 0 || resume.vacanciesToApply === 0))
                                    ? "#d1d5db"
                                    : "#a3e635",
                                color: (!isPaused && (availableResponses === 0 || resume.vacanciesToApply === 0))
                                    ? "#6b7280"
                                    : "#262A41",
                                cursor: (!isPaused && (availableResponses === 0 || resume.vacanciesToApply === 0))
                                    ? "not-allowed"
                                    : "pointer",
                                "&:hover": {
                                    background: (!isPaused && (availableResponses === 0 || resume.vacanciesToApply === 0))
                                        ? "#d1d5db"
                                        : "#b3e900"
                                },
                                "&:active": {
                                    transform: "scale(0.98)",
                                    transition: "transform 0.1s"
                                },
                                "&:disabled": {
                                    background: "#d1d5db",
                                    color: "#6b7280"
                                }
                            }}
                        >
                            {isPaused ? 'Продолжить' : 'Запустить отклики'}
                        </Button>
                    )}

                    {/* Завершить отправку */}
                    {(isApplying || isPaused) && (
                        <Button
                            onClick={handleComplete}
                            fullWidth
                            sx={{
                                textTransform: "none",
                                fontSize: { xs: "16px", sm: "18px" },
                                fontFamily: "Raleway",
                                fontWeight: "600",
                                borderRadius: "20px",
                                padding: { xs: "14px", sm: "16px" },
                                minHeight: "52px",
                                background: "#4169E1",
                                color: "#fff",
                                "&:hover": {
                                    background: "#3557C1"
                                },
                                "&:active": {
                                    transform: "scale(0.98)",
                                    transition: "transform 0.1s"
                                }
                            }}
                        >
                            Завершить отправку
                        </Button>
                    )}
                </Box>
            </Box>

            {/* Диалог процесса отправки (только для ошибок и no_vacancies) */}
            {(phase === 'error' || phase === 'no_vacancies') && (
                <Dialog
                    open={showDialog}
                    onClose={(_event, reason) => {
                        if (reason === 'backdropClick' || reason === 'escapeKeyDown') {
                            return;
                        }
                        if (phase === 'error') {
                            setShowDialog(false);
                            setPhase('idle');
                        }
                    }}
                    disableEscapeKeyDown
                    maxWidth="sm"
                    fullWidth
                    sx={{
                        '& .MuiDialog-paper': {
                            width: { xs: '90%', sm: '500px' },
                            maxWidth: '90vw',
                            margin: { xs: 2, sm: 4 }
                        }
                    }}
                >
                    <DialogTitle>{phase === 'error' ? 'Ошибка' : 'Уведомление'}</DialogTitle>
                    <DialogContent>
                        {phase === 'no_vacancies' ? (
                            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 2 }}>
                                <Typography variant="body1" sx={{ textAlign: 'center', fontFamily: 'Raleway' }}>
                                    Отправка откликов сегодня не доступна
                                </Typography>
                                <Button
                                    variant="contained"
                                    onClick={() => {
                                        setShowDialog(false);
                                        setPhase('idle');
                                    }}
                                    sx={{
                                        textTransform: "none",
                                        color: "#fff",
                                        fontSize: "16px",
                                        fontFamily: "Raleway",
                                        background: "#4169E1",
                                        borderRadius: "10px",
                                        "&:hover": { background: "#3557C1" },
                                        px: 4,
                                        py: 1
                                    }}
                                >
                                    OK
                                </Button>
                            </Box>
                        ) : (
                            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 2 }}>
                                <Typography variant="body2" color="error" sx={{ mb: 2, fontFamily: 'Raleway' }}>
                                    {errorMessage}
                                </Typography>
                                <Button
                                    variant="contained"
                                    onClick={() => {
                                        setShowDialog(false);
                                        setPhase('idle');
                                    }}
                                    sx={{
                                        textTransform: "none",
                                        color: "#fff",
                                        fontSize: "16px",
                                        fontFamily: "Raleway",
                                        background: "#4169E1",
                                        borderRadius: "10px",
                                        "&:hover": { background: "#3557C1" },
                                        px: 4,
                                        py: 1
                                    }}
                                >
                                    OK
                                </Button>
                            </Box>
                        )}
                    </DialogContent>
                </Dialog>
            )}

            {/* Диалог завершения */}
            <Dialog
                open={showCompletionDialog}
                onClose={() => {}}
                maxWidth="sm"
                fullWidth
                sx={{
                    '& .MuiDialog-paper': {
                        width: { xs: '90%', sm: '500px' },
                        maxWidth: '90vw',
                        margin: { xs: 2, sm: 4 }
                    }
                }}
            >
                <DialogTitle sx={{ textAlign: 'center', fontSize: '20px', fontWeight: '600', fontFamily: 'Raleway' }}>
                    Отправка завершена
                </DialogTitle>
                <DialogContent>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 2 }}>
                        <Typography variant="body1" sx={{ textAlign: 'center', fontFamily: 'Raleway' }}>
                            Всего отправлено откликов: {completionCount}
                        </Typography>
                        <Button
                            variant="contained"
                            onClick={() => {
                                setShowCompletionDialog(false);
                                window.location.reload();
                            }}
                            sx={{
                                textTransform: "none",
                                color: "#fff",
                                fontSize: "16px",
                                fontFamily: "Raleway",
                                fontWeight: "500",
                                background: "#4169E1",
                                borderRadius: "10px",
                                "&:hover": { background: "#3557C1" },
                                px: 4,
                                py: 1
                            }}
                        >
                            OK
                        </Button>
                    </Box>
                </DialogContent>
            </Dialog>
        </Box>
    );
};

export default ResumeResponseMobile;

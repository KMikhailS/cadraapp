import {type FunctionComponent, useState, useRef, useEffect} from "react";
import { Typography, Box } from "@mui/material";
import { useNavigate } from "react-router";
import HamburgerMenu from "./HamburgerMenu";
import ResumeCardMobile, { type ResumeCardMobileRef } from "./ResumeCardMobile";
import ResumeResponseMobile from "./ResumeResponseMobile";
import ResumeSettingsMobile from "./ResumeSettingsMobile";
import OnboardingTooltip from "./OnboardingTooltip";
import OnboardingOverlay from "./OnboardingOverlay";
import type { UserInfo, Resume } from "../../types/auth.types";
import api from "../../services/api";
import { Progress } from "../ui/progress";

export type SearchType = {
    className?: string;
    userInfo?: UserInfo;
};

const SearchMobile: FunctionComponent<SearchType> = ({ className = "", userInfo }) => {
    const navigate = useNavigate();
    const [selectedResume, setSelectedResume] = useState<Resume | null>(null);
    const [viewMode, setViewMode] = useState<'list' | 'responses' | 'settings'>('list');

    // Onboarding state
    const [currentOnboardingStep, setCurrentOnboardingStep] = useState<number>(0);
    const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
    const [onboardingCompleted, setOnboardingCompleted] = useState<boolean>(false);

    // Refs for onboarding targets
    const resumeListRef = useRef<HTMLDivElement>(null);
    const firstResumeCardRef = useRef<ResumeCardMobileRef>(null);
    const tariffButtonRef = useRef<HTMLDivElement>(null);

    // Initialize onboarding when userInfo is loaded
    useEffect(() => {
        if (userInfo && userInfo.showOnboarding === true && currentOnboardingStep === 0 && !onboardingCompleted) {
            setCurrentOnboardingStep(1);
        }
    }, [userInfo, currentOnboardingStep, onboardingCompleted]);

    // Update target rect when step changes
    useEffect(() => {
        if (currentOnboardingStep === 0) {
            setTargetRect(null);
            return;
        }

        const updateTargetRect = () => {
            let targetElement: HTMLElement | null = null;

            switch (currentOnboardingStep) {
                case 1:
                    // Resume list container
                    targetElement = resumeListRef.current;
                    break;
                case 2:
                    // Configure button in first resume card
                    if (firstResumeCardRef.current?.configButtonRef.current) {
                        targetElement = firstResumeCardRef.current.configButtonRef.current;
                    }
                    break;
                case 3:
                    // Response button in first resume card
                    if (firstResumeCardRef.current?.responseButtonRef.current) {
                        targetElement = firstResumeCardRef.current.responseButtonRef.current;
                    }
                    break;
                case 4:
                    // Tariff button
                    targetElement = tariffButtonRef.current;
                    break;
            }

            if (targetElement) {
                setTargetRect(targetElement.getBoundingClientRect());
            }
        };

        updateTargetRect();
        window.addEventListener('resize', updateTargetRect);
        window.addEventListener('scroll', updateTargetRect);

        return () => {
            window.removeEventListener('resize', updateTargetRect);
            window.removeEventListener('scroll', updateTargetRect);
        };
    }, [currentOnboardingStep]);

    // Complete onboarding
    const completeOnboarding = async () => {
        // Mark onboarding as completed immediately to prevent re-triggering
        setOnboardingCompleted(true);
        setCurrentOnboardingStep(0);
        setTargetRect(null);

        // Try to update on server, but don't block UI if it fails
        try {
            await api.post('/me/onboarding', { showOnboarding: false });
        } catch (error) {
            console.error('Failed to complete onboarding on server:', error);
            // Onboarding is still completed locally, user won't see it again in this session
        }
    };

    // Handle next button
    const handleNext = () => {
        const hasResumes = userInfo?.resumes && userInfo.resumes.length > 0;

        // Skip steps 2-3 if no resumes
        if (currentOnboardingStep === 1 && !hasResumes) {
            setCurrentOnboardingStep(4);
        } else if (currentOnboardingStep < 4) {
            setCurrentOnboardingStep(currentOnboardingStep + 1);
        } else {
            completeOnboarding();
        }
    };

    // Handle skip button
    const handleSkip = () => {
        completeOnboarding();
    };

    // Get current tooltip message
    const getTooltipMessage = (): string => {
        switch (currentOnboardingStep) {
            case 1:
                return "Здесь показаны ваши существующие резюме из HeadHunter";
            case 2:
                return "Здесь вы можете настроить параметры поиска подходящих вакансий";
            case 3:
                return "Здесь вы можете запустить процесс откликов на вакансии";
            case 4:
                return "Нажмите сюда, чтобы оформить или изменить тариф";
            default:
                return "";
        }
    };

    // Get current target ref for tooltip
    const getCurrentTargetRef = (): React.RefObject<HTMLElement> | null => {
        switch (currentOnboardingStep) {
            case 1:
                return resumeListRef as React.RefObject<HTMLElement>;
            case 2:
                return (firstResumeCardRef.current?.configButtonRef || null) as React.RefObject<HTMLElement> | null;
            case 3:
                return (firstResumeCardRef.current?.responseButtonRef || null) as React.RefObject<HTMLElement> | null;
            case 4:
                return tariffButtonRef as React.RefObject<HTMLElement>;
            default:
                return null;
        }
    };

    // Если выбрано резюме, показываем соответствующий компонент
    if (selectedResume && viewMode === 'responses') {
        return (
            <ResumeResponseMobile
                resume={selectedResume}
                selectedTariff={userInfo?.selectedTariff ?? null}
                onBack={() => {
                    setSelectedResume(null);
                    setViewMode('list');
                }}
            />
        );
    }

    if (selectedResume && viewMode === 'settings') {
        return (
            <ResumeSettingsMobile
                resume={selectedResume}
                onBack={() => {
                    setSelectedResume(null);
                    setViewMode('list');
                }}
            />
        );
    }

    return (
        <Box
            className={`w-full bg-[#fafafa] min-h-screen flex flex-col ${className}`}
        >
            <Box className="fixed top-5 left-5 z-50">
                <HamburgerMenu />
            </Box>

            <Box className="flex-1 flex flex-col items-center pt-[68px] pb-6 gap-3">
                <Box className="w-full px-4">
                    <Box className="bg-white rounded-[20px] p-4 flex items-center justify-between">
                        <Typography
                            className="text-black"
                            variant="inherit"
                            variantMapping={{ inherit: "h1" }}
                            sx={{ fontFamily: "Raleway", fontWeight: "700", fontSize: "22px", margin: 0 }}
                        >
                            Мои Резюме
                        </Typography>
                        <svg
                            width="32"
                            height="32"
                            viewBox="0 0 32 32"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <rect x="6" y="4" width="20" height="24" rx="2" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                            <line x1="10" y1="10" x2="22" y2="10" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
                            <line x1="10" y1="15" x2="22" y2="15" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
                            <line x1="10" y1="20" x2="18" y2="20" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                    </Box>
                </Box>

                <Box ref={resumeListRef} className="w-full px-4 flex flex-col gap-3">
                    {userInfo?.message ? (
                        <Box className="w-3/4 mx-auto mt-auto mb-6">
                            <Typography
                                className="!m-0 text-center text-base text-gray-700"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                            >
                                {userInfo.message}
                            </Typography>
                        </Box>
                    ) : userInfo?.resumes && userInfo.resumes.length > 0 ? (
                        <>
                            {userInfo.resumes.map((resume, index) => (
                                <ResumeCardMobile
                                    key={resume.id}
                                    ref={index === 0 ? firstResumeCardRef : null}
                                    resume={resume}
                                    // selectedTariff={userInfo?.selectedTariff ?? null}
                                    onResponses={() => {
                                        setSelectedResume(resume);
                                        setViewMode('responses');
                                    }}
                                    onConfigure={() => {
                                        setSelectedResume(resume);
                                        setViewMode('settings');
                                    }}
                                />
                            ))}
                            <Box className="bg-white rounded-[20px] p-4">
                                {userInfo?.selectedTariff && userInfo.selectedTariff.isActive ? (
                                    <>
                                        <Typography
                                            className="text-center text-gray-700 mb-3"
                                            variant="inherit"
                                            variantMapping={{ inherit: "p" }}
                                            sx={{ fontFamily: "Raleway", fontWeight: "600", fontSize: "16px", margin: 0, marginBottom: "12px" }}
                                        >
                                            Текущий тариф
                                        </Typography>
                                        <Box className="w-3/4 mx-auto mb-3 px-2">
                                            <Progress
                                                value={((userInfo.selectedTariff.spentResponses ?? 0) / userInfo.selectedTariff.maxResponses) * 100}
                                                className="h-2 bg-[#E6F0FF]"
                                                indicatorClassName="bg-[#4169E1]"
                                            />
                                        </Box>
                                        <Typography
                                            className="text-center text-gray-700 mt-2 mb-2"
                                            variant="inherit"
                                            variantMapping={{ inherit: "p" }}
                                            sx={{ fontFamily: "Raleway", fontWeight: "400", fontSize: "14px", margin: 0, marginTop: "8px", marginBottom: "8px" }}
                                        >
                                            {userInfo.selectedTariff.spentResponses ?? 0} из {userInfo.selectedTariff.maxResponses} откликов
                                        </Typography>
                                        <Box
                                            ref={tariffButtonRef}
                                            className="w-3/4 mx-auto bg-[#8ee800] rounded-[20px] p-4 flex items-center justify-center"
                                        >
                                            <Typography
                                                className="text-black"
                                                variant="inherit"
                                                variantMapping={{ inherit: "h2" }}
                                                sx={{ fontFamily: "Raleway", fontWeight: "700", fontSize: "20px", margin: 0 }}
                                            >
                                                {userInfo.selectedTariff.title}
                                            </Typography>
                                        </Box>
                                        <Typography
                                            className="text-center text-gray-700 cursor-pointer"
                                            variant="inherit"
                                            variantMapping={{ inherit: "p" }}
                                            sx={{ fontFamily: "Raleway", fontWeight: "600", fontSize: "16px", margin: 0, marginTop: "16px" }}
                                            onClick={() => navigate('/subscription')}
                                        >
                                            Изменить тариф
                                        </Typography>
                                    </>
                                ) : (
                                    <Box
                                        ref={tariffButtonRef}
                                        className="w-3/4 mx-auto bg-[#8ee800] rounded-[20px] p-4 flex items-center justify-center cursor-pointer"
                                        onClick={() => navigate('/subscription')}
                                    >
                                        <Typography
                                            className="text-black"
                                            variant="inherit"
                                            variantMapping={{ inherit: "h2" }}
                                            sx={{ fontFamily: "Raleway", fontWeight: "700", fontSize: "20px", margin: 0 }}
                                        >
                                            Оформить тариф
                                        </Typography>
                                    </Box>
                                )}
                            </Box>
                        </>
                    ) : (
                        <Box className="w-3/4 mx-auto mt-auto mb-6">
                            <Typography
                                className="!m-0 text-center text-base text-gray-700"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                            >
                                У вас нет резюме на hh.ru
                            </Typography>
                        </Box>
                    )}
                </Box>
            </Box>

            {/* Onboarding overlay and tooltip */}
            {currentOnboardingStep > 0 && (
                <>
                    <OnboardingOverlay
                        active={currentOnboardingStep > 0}
                        targetRect={targetRect}
                    />
                    {getCurrentTargetRef() && (
                        <OnboardingTooltip
                            step={currentOnboardingStep}
                            totalSteps={4}
                            targetRef={getCurrentTargetRef()!}
                            message={getTooltipMessage()}
                            onNext={handleNext}
                            onSkip={handleSkip}
                        />
                    )}
                </>
            )}
        </Box>
    );
};

export default SearchMobile;

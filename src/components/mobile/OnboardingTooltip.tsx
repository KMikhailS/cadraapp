import { type FunctionComponent, useEffect, useState, useRef } from "react";
import { Box, Typography, Button } from "@mui/material";

export interface OnboardingTooltipProps {
    step: number;
    totalSteps: number;
    targetRef: React.RefObject<HTMLElement>;
    message: string;
    onNext: () => void;
    onSkip: () => void;
}

const OnboardingTooltip: FunctionComponent<OnboardingTooltipProps> = ({
    step,
    totalSteps,
    targetRef,
    message,
    onNext,
    onSkip
}) => {
    const [position, setPosition] = useState({ top: 0, left: 0, preferBottom: true });
    const tooltipRef = useRef<HTMLDivElement>(null);

    const calculatePosition = () => {
        if (!targetRef.current || !tooltipRef.current) return;

        const targetRect = targetRef.current.getBoundingClientRect();
        const tooltipRect = tooltipRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const viewportWidth = window.innerWidth;

        const padding = 16;
        const gap = 12;

        // Calculate available space
        const spaceBelow = viewportHeight - targetRect.bottom - gap - padding;
        const spaceAbove = targetRect.top - gap - padding;

        // Prefer bottom, fallback to top if not enough space
        const preferBottom = spaceBelow >= tooltipRect.height || spaceBelow > spaceAbove;

        let top: number;
        if (preferBottom) {
            top = targetRect.bottom + gap;
        } else {
            top = targetRect.top - tooltipRect.height - gap;
        }

        // Center horizontally relative to target, but keep within viewport
        let left = targetRect.left + (targetRect.width / 2) - (tooltipRect.width / 2);

        // Keep within viewport bounds
        if (left < padding) {
            left = padding;
        } else if (left + tooltipRect.width > viewportWidth - padding) {
            left = viewportWidth - padding - tooltipRect.width;
        }

        // Ensure top is within viewport
        if (top < padding) {
            top = padding;
        } else if (top + tooltipRect.height > viewportHeight - padding) {
            top = viewportHeight - padding - tooltipRect.height;
        }

        setPosition({ top, left, preferBottom });
    };

    useEffect(() => {
        calculatePosition();
        window.addEventListener('resize', calculatePosition);
        window.addEventListener('scroll', calculatePosition);

        return () => {
            window.removeEventListener('resize', calculatePosition);
            window.removeEventListener('scroll', calculatePosition);
        };
    }, [targetRef.current]);

    if (!targetRef.current) return null;

    return (
        <Box
            ref={tooltipRef}
            sx={{
                position: 'fixed',
                top: position.top,
                left: position.left,
                zIndex: 10001,
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '16px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                maxWidth: '320px',
                width: 'calc(100vw - 32px)',
                pointerEvents: 'auto',
            }}
        >
            {/* Step indicator */}
            <Typography
                sx={{
                    fontFamily: 'Raleway',
                    fontSize: '14px',
                    fontWeight: 500,
                    color: '#64748b',
                    marginBottom: '8px',
                }}
            >
                Шаг {step} из {totalSteps}
            </Typography>

            {/* Message */}
            <Typography
                sx={{
                    fontFamily: 'Raleway',
                    fontSize: '16px',
                    fontWeight: 400,
                    lineHeight: 1.5,
                    color: '#1a1a1a',
                    marginBottom: '16px',
                }}
            >
                {message}
            </Typography>

            {/* Progress dots */}
            <Box
                sx={{
                    display: 'flex',
                    gap: '8px',
                    marginBottom: '16px',
                    justifyContent: 'center',
                }}
            >
                {Array.from({ length: totalSteps }, (_, i) => (
                    <Box
                        key={i}
                        sx={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            backgroundColor: i < step ? '#2563eb' : '#cbd5e1',
                        }}
                    />
                ))}
            </Box>

            {/* Buttons */}
            <Box
                sx={{
                    display: 'flex',
                    gap: '12px',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <Button
                    onClick={onSkip}
                    sx={{
                        textTransform: 'none',
                        color: '#64748b',
                        fontFamily: 'Raleway',
                        fontSize: '16px',
                        fontWeight: 400,
                        padding: '8px 12px',
                        minWidth: 'auto',
                        '&:hover': {
                            backgroundColor: 'transparent',
                            opacity: 0.8,
                        },
                    }}
                >
                    Пропустить
                </Button>

                <Button
                    onClick={onNext}
                    variant="contained"
                    disableElevation
                    sx={{
                        textTransform: 'none',
                        color: '#ffffff',
                        fontFamily: 'Raleway',
                        fontSize: '16px',
                        fontWeight: 500,
                        background: 'linear-gradient(90deg, #2563eb 0%, #60a5fa 100%)',
                        borderRadius: '8px',
                        minHeight: '44px',
                        minWidth: '100px',
                        padding: '0 20px',
                        '&:hover': {
                            background: 'linear-gradient(90deg, #2563eb 0%, #60a5fa 100%)',
                            opacity: 0.9,
                        },
                    }}
                >
                    Далее
                </Button>
            </Box>
        </Box>
    );
};

export default OnboardingTooltip;

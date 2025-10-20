import { type FunctionComponent } from "react";
import { Box } from "@mui/material";

export interface OnboardingOverlayProps {
    active: boolean;
    targetRect: DOMRect | null;
}

const OnboardingOverlay: FunctionComponent<OnboardingOverlayProps> = ({
    active,
    targetRect,
}) => {
    if (!active || !targetRect) return null;

    // Add padding around target element for spotlight
    const padding = 8;
    const borderRadius = 20;

    return (
        <Box
            sx={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 10000,
                pointerEvents: 'none',
            }}
        >
            {/* Highlighted element with cutout effect */}
            <Box
                sx={{
                    position: 'absolute',
                    top: targetRect.top - padding,
                    left: targetRect.left - padding,
                    width: targetRect.width + (padding * 2),
                    height: targetRect.height + (padding * 2),
                    borderRadius: `${borderRadius}px`,
                    boxShadow: `
                        0 0 0 4px rgba(37, 99, 235, 0.3),
                        0 0 0 8px rgba(37, 99, 235, 0.15),
                        0 0 0 9999px rgba(0, 0, 0, 0.75)
                    `,
                }}
            />
        </Box>
    );
};

export default OnboardingOverlay;

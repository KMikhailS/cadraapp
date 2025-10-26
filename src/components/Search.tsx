import { ResumeCard } from "./ResumeCard.tsx";
import { ResumeDashboard } from "./ResumeDashboard.tsx";
import type {JSX} from "react";
import type {UserInfo, Resume} from "../types/auth.types.ts";
import { useState } from "react";

interface SearchProps {
    userInfo?: UserInfo;
}

export const Search = ({ userInfo }: SearchProps): JSX.Element => {
    const [selectedResume, setSelectedResume] = useState<Resume | null>(null);

    const handleResumeClick = (resume: Resume) => {
        setSelectedResume(resume);
    };

    const handleBack = () => {
        setSelectedResume(null);
    };

    if (selectedResume && userInfo) {
        return <ResumeDashboard resume={selectedResume} userInfo={userInfo} selectedTariff={userInfo.selectedTariff} onBack={handleBack} />;
    }

    return (
        <div className="p-8">
            <h1 className="text-2xl mb-6" style={{ fontFamily: 'Raleway', fontWeight: 500, fontSize: 'calc(1.5rem + 4px)' }}>Мои резюме</h1>
            <div className="w-full mb-6 space-y-4">
                {userInfo?.resumes?.map((resume) => (
                    <ResumeCard
                        key={resume.id}
                        resume={resume}
                        selectedTariff={userInfo.selectedTariff}
                        onClick={() => handleResumeClick(resume)}
                    />
                ))}
            </div>
        </div>
    );
};

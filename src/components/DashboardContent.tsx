import { ResumeCard } from "./ResumeCard.tsx";
import type {JSX} from "react";
import type {UserInfo} from "../types/auth.types.ts";

interface DashboardContentProps {
    userInfo?: UserInfo;
}

export const DashboardContent = ({ userInfo }: DashboardContentProps): JSX.Element => {

    return (
        <div className="p-6">
            <div className="w-full mb-6 space-y-4">
                {userInfo?.resumes?.map((resume) => (
                    <ResumeCard key={resume.id} resume={resume} />
                ))}
            </div>
        </div>
    );
};

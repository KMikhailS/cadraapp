import { ResumeCard } from "./ResumeCard.tsx";
import type {JSX} from "react";
import type {UserInfo} from "../types/auth.types.ts";

interface SearchProps {
    userInfo?: UserInfo;
}

export const Search = ({ userInfo }: SearchProps): JSX.Element => {

    return (
        <div className="py-6">
            <h1 className="text-2xl mb-6 ml-[30px]" style={{ fontFamily: 'Raleway', fontWeight: 500, fontSize: 'calc(1.5rem + 4px)' }}>Мои резюме</h1>
            <div className="w-full mb-6 space-y-4 px-6">
                {userInfo?.resumes?.map((resume) => (
                    <ResumeCard
                        key={resume.id}
                        resume={resume}
                        selectedTariff={userInfo.selectedTariff}
                    />
                ))}
            </div>
        </div>
    );
};

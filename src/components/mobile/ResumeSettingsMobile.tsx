import {type FunctionComponent, useState, useRef, useEffect} from "react";
import { Typography, Box, Dialog, DialogTitle, DialogContent, Button } from "@mui/material";
import HamburgerMenu from "./HamburgerMenu";
import type { Resume } from "../../types/auth.types";
import api from "../../services/api";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

const EXPERIENCE_OPTIONS = [
    { id: "noExperience", name: "Нет опыта" },
    { id: "between1And3", name: "От 1 года до 3 лет" },
    { id: "between3And6", name: "От 3 до 6 лет" },
    { id: "moreThan6", name: "Более 6 лет" }
];

const EMPLOYMENT_OPTIONS = [
    { id: "full", name: "Полная занятость" },
    { id: "part", name: "Частичная занятость" },
    { id: "project", name: "Проектная работа" },
    { id: "volunteer", name: "Волонтерство" },
    { id: "probation", name: "Стажировка" }
];

const CURRENCY_OPTIONS = [
    { code: "AZN", abbr: "₼", name: "Манаты", in_use: false },
    { code: "BYR", abbr: "Br", name: "Белорусские рубли", in_use: false },
    { code: "EUR", abbr: "€", name: "Евро", in_use: true },
    { code: "GEL", abbr: "₾", name: "Грузинский лари", in_use: false },
    { code: "KGS", abbr: "сом", name: "Кыргызский сом", in_use: false },
    { code: "KZT", abbr: "₸", name: "Тенге", in_use: false },
    { code: "RUR", abbr: "₽", name: "Рубли", in_use: true },
    { code: "UAH", abbr: "₴", name: "Гривны", in_use: false },
    { code: "USD", abbr: "$", name: "Доллары", in_use: true },
    { code: "UZS", abbr: "so'm", name: "Узбекский сум", in_use: false }
].filter(c => c.in_use);

export type ResumeSettingsMobileProps = {
    className?: string;
    resume: Resume;
    onBack: () => void;
};

const ResumeSettingsMobile: FunctionComponent<ResumeSettingsMobileProps> = ({
    className = "",
    resume,
    onBack
}) => {
    const [isSaving, setIsSaving] = useState(false);
    const textRef = useRef<HTMLInputElement>(null);
    const [salary, setSalary] = useState<string>(resume.settings?.salary || "");
    const [experienceId, setExperienceId] = useState<string>(resume.settings?.experience || "");
    const [employmentId, setEmploymentId] = useState<string>(resume.settings?.employment || "");
    const [currencyCode, setCurrencyCode] = useState<string>(resume.settings?.currency || "");
    const [hasChanges, setHasChanges] = useState(false);
    const [showDialog, setShowDialog] = useState(false);
    const [dialogMessage, setDialogMessage] = useState("");
    const [isError, setIsError] = useState(false);

    // Синхронизация полей с данными резюме при изменении resume
    useEffect(() => {
        setSalary(resume.settings?.salary || "");
        setExperienceId(resume.settings?.experience || "");
        setEmploymentId(resume.settings?.employment || "");
        setCurrencyCode(resume.settings?.currency || "");
        if (textRef.current) {
            textRef.current.value = resume.settings?.text || "";
        }
        setHasChanges(false);
    }, [resume]);

    // Проверка наличия изменений
    useEffect(() => {
        const textValue = textRef.current?.value || "";
        const initialText = resume.settings?.text || "";
        const initialSalary = resume.settings?.salary || "";
        const initialExperience = resume.settings?.experience || "";
        const initialEmployment = resume.settings?.employment || "";
        const initialCurrency = resume.settings?.currency || "";

        const changed =
            textValue !== initialText ||
            salary !== initialSalary ||
            experienceId !== initialExperience ||
            employmentId !== initialEmployment ||
            currencyCode !== initialCurrency;

        setHasChanges(changed);
    }, [salary, experienceId, employmentId, currencyCode, resume]);

    const handleTextChange = () => {
        // Триггер для проверки изменений
        const textValue = textRef.current?.value || "";
        const initialText = resume.settings?.text || "";
        const initialSalary = resume.settings?.salary || "";
        const initialExperience = resume.settings?.experience || "";
        const initialEmployment = resume.settings?.employment || "";
        const initialCurrency = resume.settings?.currency || "";

        const changed =
            textValue !== initialText ||
            salary !== initialSalary ||
            experienceId !== initialExperience ||
            employmentId !== initialEmployment ||
            currencyCode !== initialCurrency;

        setHasChanges(changed);
    };

    const handleSalaryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;

        // Разрешаем пустую строку
        if (value === "") {
            setSalary("");
            return;
        }

        // Паттерн: только цифры, опциональная точка и максимум 2 цифры после точки
        const regex = /^\d+(\.\d{0,2})?$/;

        if (regex.test(value)) {
            setSalary(value);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await api.post(`/settings/${resume.id}`, {
                text: textRef.current?.value || "",
                experience: experienceId,
                employment: employmentId,
                salary: salary,
                currency: currencyCode
            });
            // Успешно сохранено
            setDialogMessage("Настройки успешно сохранены");
            setIsError(false);
            setShowDialog(true);
        } catch (error) {
            console.error("Ошибка при сохранении настроек:", error);
            setDialogMessage("Ошибка при сохранении настроек");
            setIsError(true);
            setShowDialog(true);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Box
            className={`w-full bg-[#fafafa] min-h-screen flex flex-col ${className}`}
        >
            <Box className="fixed top-5 left-5 z-50">
                <HamburgerMenu />
            </Box>

            <Box className="flex-1 flex flex-col items-center pt-20 pb-6">
                <Box className="w-full px-4 mb-2">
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

                <Box className="w-full px-4 mb-3">
                    <Typography
                        className="text-black text-center"
                        variant="inherit"
                        variantMapping={{ inherit: "h1" }}
                        sx={{ fontFamily: "Raleway", fontWeight: "700", fontSize: "24px", margin: 0, marginBottom: "12px" }}
                    >
                        Настройки резюме
                    </Typography>
                    <Box className="bg-white rounded-[20px] p-4">
                        <Typography
                            className="text-black"
                            variant="inherit"
                            variantMapping={{ inherit: "h2" }}
                            sx={{ fontFamily: "Raleway", fontWeight: "700", fontSize: "20px", margin: 0 }}
                        >
                            {resume.title}
                        </Typography>
                    </Box>
                </Box>

                <Box className="w-full">
                    <Box className="bg-white rounded-[20px] py-4 flex flex-col gap-4 mx-4">
                        {/* Поисковая строка */}
                        <Box className="px-4">
                            <Typography
                                className="text-gray-500"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                                sx={{ fontFamily: "Raleway", fontWeight: "400", fontSize: "14px", margin: 0, marginBottom: "8px" }}
                            >
                                Поисковая строка
                            </Typography>
                            <input
                                ref={textRef}
                                type="text"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3b82f6] box-border"
                                style={{ fontFamily: "Raleway", fontSize: "16px" }}
                                defaultValue={resume.settings?.text || ""}
                                onChange={handleTextChange}
                            />
                        </Box>

                        {/* Опыт работы */}
                        <Box className="px-4">
                            <Typography
                                className="text-gray-500"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                                sx={{ fontFamily: "Raleway", fontWeight: "400", fontSize: "14px", margin: 0, marginBottom: "8px" }}
                            >
                                Опыт работы
                            </Typography>
                            <Select value={experienceId || "none"} onValueChange={(value) => setExperienceId(value === "none" ? "" : value)}>
                                <SelectTrigger
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3b82f6] box-border"
                                    style={{ fontFamily: "Raleway", fontSize: "16px", height: "auto" }}
                                >
                                    <SelectValue placeholder="Выберите опыт работы" />
                                </SelectTrigger>
                                <SelectContent className="bg-white">
                                    <SelectItem
                                        value="none"
                                        style={{ fontFamily: "Raleway", fontSize: "16px" }}
                                    >
                                        Не указано
                                    </SelectItem>
                                    {EXPERIENCE_OPTIONS.map((option) => (
                                        <SelectItem
                                            key={option.id}
                                            value={option.id}
                                            style={{ fontFamily: "Raleway", fontSize: "16px" }}
                                        >
                                            {option.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Box>

                        {/* Тип занятости */}
                        <Box className="px-4">
                            <Typography
                                className="text-gray-500"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                                sx={{ fontFamily: "Raleway", fontWeight: "400", fontSize: "14px", margin: 0, marginBottom: "8px" }}
                            >
                                Тип занятости
                            </Typography>
                            <Select value={employmentId || "none"} onValueChange={(value) => setEmploymentId(value === "none" ? "" : value)}>
                                <SelectTrigger
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3b82f6] box-border"
                                    style={{ fontFamily: "Raleway", fontSize: "16px", height: "auto" }}
                                >
                                    <SelectValue placeholder="Выберите тип занятости" />
                                </SelectTrigger>
                                <SelectContent className="bg-white">
                                    <SelectItem
                                        value="none"
                                        style={{ fontFamily: "Raleway", fontSize: "16px" }}
                                    >
                                        Не указано
                                    </SelectItem>
                                    {EMPLOYMENT_OPTIONS.map((option) => (
                                        <SelectItem
                                            key={option.id}
                                            value={option.id}
                                            style={{ fontFamily: "Raleway", fontSize: "16px" }}
                                        >
                                            {option.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Box>

                        {/* Размер заработной платы */}
                        <Box className="px-4">
                            <Typography
                                className="text-gray-500"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                                sx={{ fontFamily: "Raleway", fontWeight: "400", fontSize: "14px", margin: 0, marginBottom: "8px" }}
                            >
                                Размер заработной платы
                            </Typography>
                            <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3b82f6] box-border"
                                style={{ fontFamily: "Raleway", fontSize: "16px" }}
                                value={salary}
                                onChange={handleSalaryChange}
                                placeholder="0.00"
                            />
                        </Box>

                        {/* Валюта */}
                        <Box className="px-4">
                            <Typography
                                className="text-gray-500"
                                variant="inherit"
                                variantMapping={{ inherit: "p" }}
                                sx={{ fontFamily: "Raleway", fontWeight: "400", fontSize: "14px", margin: 0, marginBottom: "8px" }}
                            >
                                Валюта
                            </Typography>
                            <Select value={currencyCode || "none"} onValueChange={(value) => setCurrencyCode(value === "none" ? "" : value)}>
                                <SelectTrigger
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#3b82f6] box-border"
                                    style={{ fontFamily: "Raleway", fontSize: "16px", height: "auto" }}
                                >
                                    <SelectValue placeholder="Выберите валюту" />
                                </SelectTrigger>
                                <SelectContent className="bg-white">
                                    <SelectItem
                                        value="none"
                                        style={{ fontFamily: "Raleway", fontSize: "16px" }}
                                    >
                                        Не указано
                                    </SelectItem>
                                    {CURRENCY_OPTIONS.map((option) => (
                                        <SelectItem
                                            key={option.code}
                                            value={option.code}
                                            style={{ fontFamily: "Raleway", fontSize: "16px" }}
                                        >
                                            {option.abbr} {option.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Box>
                    </Box>
                </Box>

                <Box className="w-full mt-4 pb-6">
                    <Box className="mx-4">
                        <button
                            onClick={handleSave}
                            disabled={!hasChanges || isSaving}
                            className="w-full bg-[#3b82f6] text-white py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{ fontFamily: "Raleway", fontSize: "16px" }}
                        >
                            {isSaving ? "Сохранение..." : "Сохранить"}
                        </button>
                    </Box>
                </Box>
            </Box>

            <Dialog
                open={showDialog}
                onClose={() => setShowDialog(false)}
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
                <DialogTitle>{isError ? "Ошибка" : "Успешно"}</DialogTitle>
                <DialogContent>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 2 }}>
                        <Typography variant="body1" sx={{ textAlign: 'center' }} color={isError ? "error" : "text.primary"}>
                            {dialogMessage}
                        </Typography>
                        <Button
                            variant="contained"
                            onClick={() => setShowDialog(false)}
                            sx={{
                                textTransform: "none",
                                color: "#fff",
                                fontSize: "16px",
                                background: "#004dff",
                                borderRadius: "10px",
                                "&:hover": { background: "#0040cc" },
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

export default ResumeSettingsMobile;

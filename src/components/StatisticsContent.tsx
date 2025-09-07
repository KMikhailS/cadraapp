// import { Button } from "./ui/button.tsx";
import { Card, CardContent } from "./ui/card.tsx";
import type {JSX} from "react";
import { useState, useEffect } from "react";
import { api } from "../services/api.ts";
import type { NegotiationsStats } from "../types/auth.types.ts";

// const timeFilters = [
//     { label: "Сегодня", isActive: true },
//     { label: "3 дня", isActive: false },
//     { label: "7 дней", isActive: false },
//     { label: "14 дней", isActive: false },
//     { label: "30 дней", isActive: false },
// ];

export const StatisticsContent = (): JSX.Element => {
    const [stats, setStats] = useState<NegotiationsStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/negotiations');
                setStats(response.data);
            } catch (error) {
                console.error('Failed to fetch negotiations stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const getStatisticsData = (stats: NegotiationsStats) => {
        const maxValue = stats.total || 1;
        return [
            { 
                label: "Всего отправлено", 
                value: stats.total, 
                color: "#5e47d2", 
                width: "w-full" 
            },
            { 
                label: "Не ответили", 
                value: stats.notResponded, 
                color: "#979797", 
                width: `w-[${Math.round((stats.notResponded / maxValue) * 100)}%]` 
            },
            { 
                label: "Отказали", 
                value: stats.discards, 
                color: "#ff4757", 
                width: `w-[${Math.round((stats.discards / maxValue) * 100)}%]` 
            },
            {
                label: "Пригласили на собеседование",
                value: stats.invites,
                color: "#009580",
                width: `w-[${Math.round((stats.invites / maxValue) * 100)}%]`,
            },
        ];
    };
    return (
        <div className="p-8">
            <Card className="w-full h-full bg-[#fbfcfc] rounded-[30px] border-0">
                <CardContent className="p-[65px]">
                    {/* Title and Time Filters */}
                    <div className="mb-16">
                        <h1 className="[font-family:'Nunito_Sans',Helvetica] font-bold text-black text-[40px] tracking-[0.30px] leading-[normal] mb-8">
                            Статистика
                        </h1>
                        {/*<div className="flex gap-4 flex-wrap">*/}
                        {/*    {timeFilters.map((filter) => (*/}
                        {/*        <Button*/}
                        {/*            key={filter.label}*/}
                        {/*            variant={filter.isActive ? "default" : "secondary"}*/}
                        {/*            className={`h-auto px-4 py-2 rounded font-body-text-inter-14-medium transition-colors ${*/}
                        {/*                filter.isActive*/}
                        {/*                    ? "bg-primarymain hover:bg-primarymain/90 text-gray-0210"*/}
                        {/*                    : "bg-[#d9d9d9] hover:bg-[#d9d9d9]/80 text-[#999999]"*/}
                        {/*            }`}*/}
                        {/*        >*/}
                        {/*            {filter.label}*/}
                        {/*        </Button>*/}
                        {/*    ))}*/}
                        {/*</div>*/}
                    </div>

                    {/* Statistics Bars */}
                    <div className="space-y-8">
                        {loading ? (
                            <div className="text-center text-gray-600">Загрузка статистики...</div>
                        ) : stats ? (
                            getStatisticsData(stats).map((stat) => (
                            <div key={stat.label} className="flex items-center gap-8">
                                <div className="w-[337px]">
                                    <span className="[font-family:'Inter',Helvetica] font-medium text-black text-xl tracking-[0] leading-5">
                                        {stat.label}
                                    </span>
                                </div>
                                <div className="flex-1 relative">
                                    <div
                                        className={`h-8 rounded-[300px] flex items-center justify-center ${stat.width}`}
                                        style={{ backgroundColor: stat.color }}
                                    >
                                        <span className="[font-family:'Inter',Helvetica] font-extrabold text-white text-xl tracking-[0] leading-5">
                                            {stat.value}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))
                        ) : (
                            <div className="text-center text-gray-600">Не удалось загрузить статистику</div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
import {Card, CardContent} from "./ui/card.tsx";
import type {JSX} from "react";
import {useState, useEffect} from "react";
import {api} from "../services/api.ts";
import type {NegotiationsStats, UserInfo} from "../types/auth.types.ts";

interface StatisticsProps {
    userInfo?: UserInfo;
}

export const Statistics = ({ userInfo }: StatisticsProps): JSX.Element => {
    const [stats, setStats] = useState<NegotiationsStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            // Если есть сообщение в userInfo, не делаем запрос
            if (userInfo?.message) {
                setLoading(false);
                return;
            }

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
    }, [userInfo]);

    const getStatisticsData = (stats: NegotiationsStats) => {
        const maxValue = stats.total || 1;
        return [
            {
                label: "Всего отправлено",
                value: stats.total,
                color: "#5e47d2",
                widthPercentage: stats.total === 0 ? 0 : 100
            },
            {
                label: "Не ответили",
                value: stats.notResponded,
                color: "#979797",
                widthPercentage: stats.notResponded === 0 ? 0 : Math.round((stats.notResponded / maxValue) * 100)
            },
            {
                label: "Отказали",
                value: stats.discards,
                color: "#ff4757",
                widthPercentage: stats.discards === 0 ? 0 : Math.round((stats.discards / maxValue) * 100)
            },
            {
                label: "Пригласили на собеседование",
                value: stats.invites,
                color: "#009580",
                widthPercentage: stats.invites === 0 ? 0 : Math.round((stats.invites / maxValue) * 100)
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
                    </div>

                    {/* Statistics Bars - Inverted Pyramid */}
                    <div className="space-y-6">
                        {userInfo?.message ? (
                            <div className="text-center text-gray-700 text-base">
                                {userInfo.message}
                            </div>
                        ) : loading ? (
                            <div className="text-center text-gray-600">Загрузка статистики...</div>
                        ) : stats ? (
                            getStatisticsData(stats).map((stat) => (
                                <div key={stat.label} className="flex flex-col items-center gap-3">
                                    <div className="text-center">
                                        <span className="[font-family:'Inter',Helvetica] font-medium text-black text-xl tracking-[0] leading-5">
                                            {stat.label}
                                        </span>
                                    </div>
                                    <div className="flex justify-center w-full">
                                        <div
                                            className="h-12 rounded-[300px] flex items-center justify-center"
                                            style={{
                                                backgroundColor: stat.color,
                                                width: `${stat.widthPercentage}%`,
                                                minWidth: '120px'
                                            }}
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
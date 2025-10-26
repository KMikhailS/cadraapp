import type {FunctionComponent} from "react";
import { useState, useEffect } from "react";
import { Box } from "@mui/material";
import { api } from "../../services/api.ts";
import type { NegotiationsStats, UserInfo } from "../../types/auth.types.ts";
import HamburgerMenu from "./HamburgerMenu";

export type StatisticType = {
    className?: string;
    userInfo?: UserInfo;
};

const StatisticMobile: FunctionComponent<StatisticType> = ({ className = "", userInfo }) => {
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
        <Box
            className={`w-full bg-[#fbfcfc] max-w-full overflow-hidden flex flex-col items-center !pt-[88px] !pb-[120px] box-border gap-[24px] leading-[normal] tracking-[normal] ${className}`}
        >
            <Box className="absolute top-[20px] left-[20px]">
                <HamburgerMenu />
            </Box>
            <section className="w-full max-w-[393px] flex flex-col items-center !px-5 box-border gap-6">
                <Box className="flex flex-col items-center">
                    <h1 className="[font-family:'Nunito_Sans',Helvetica] font-bold text-black text-[32px] tracking-[0.30px] leading-[normal] m-0">
                        Статистика
                    </h1>
                </Box>

                {/* Statistics Bars - Vertical Layout */}
                <div className="w-full flex flex-col items-center gap-6">
                    {userInfo?.message ? (
                        <div className="text-center text-gray-700 text-base">
                            {userInfo.message}
                        </div>
                    ) : loading ? (
                        <div className="text-center text-gray-600">Загрузка статистики...</div>
                    ) : stats ? (
                        getStatisticsData(stats).map((stat) => (
                            <div key={stat.label} className="w-full flex flex-col items-center gap-2">
                                <div className="text-center">
                                    <span className="[font-family:'Inter',Helvetica] font-medium text-black text-base tracking-[0] leading-5">
                                        {stat.label}
                                    </span>
                                </div>
                                <div className="flex justify-center w-full">
                                    <div
                                        className="h-[35px] rounded-[300px] flex items-center justify-center"
                                        style={{
                                            backgroundColor: stat.color,
                                            width: `${stat.widthPercentage}%`,
                                            minWidth: '100px'
                                        }}
                                    >
                                        <span className="[font-family:'Inter',Helvetica] font-extrabold text-white text-base tracking-[0] leading-5">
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
            </section>
        </Box>
    );
};

export default StatisticMobile;

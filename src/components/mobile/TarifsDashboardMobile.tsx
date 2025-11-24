// import type {FunctionComponent} from "react";
// import { Typography, Box } from "@mui/material";
// import HamburgerMenu from "./HamburgerMenu";
// import TariffComponentMobile from "./TariffComponentMobile";
// import { useEffect } from "react";
// import { useSearchParams } from 'react-router';
// import { AuthService } from '../../services/auth.service';
// import type { UserInfo } from '../../types/auth.types';
//
// export type TarifsDashboardMobileType = {
//     className?: string;
//     userInfo?: UserInfo;
// };
//
// const TarifsDashboardMobile: FunctionComponent<TarifsDashboardMobileType> = ({
//     className = "",
//     userInfo,
// }) => {
//     const [searchParams, setSearchParams] = useSearchParams();
//
//     // Обработка токенов после возврата с оплаты
//     useEffect(() => {
//         const handlePaymentCallback = async () => {
//             const accessToken = searchParams.get('accessToken');
//             const refreshToken = searchParams.get('refreshToken');
//             const error = searchParams.get('error');
//
//             if (error) {
//                 console.error('Payment callback error:', error);
//                 // TODO: Показать уведомление пользователю об ошибке
//                 // Очищаем параметры из URL
//                 setSearchParams({});
//                 return;
//             }
//
//             if (accessToken && refreshToken) {
//                 console.log('Processing payment callback, setting tokens...');
//
//                 // Сохраняем токены
//                 AuthService.setTokens({
//                     accessToken,
//                     refreshToken
//                 });
//
//                 // Очищаем параметры из URL для безопасности
//                 setSearchParams({});
//
//                 // Перезагружаем страницу для обновления состояния авторизации
//                 window.location.reload();
//             }
//         };
//
//         handlePaymentCallback();
//     }, [searchParams, setSearchParams]);
//
//     return (
//         <Box
//             className={`w-full bg-[#fff] max-w-full overflow-hidden flex flex-col items-center !pt-[88px] !pb-[312px] box-border gap-6 leading-[normal] tracking-[normal] text-center text-xl text-[#53b7a9] font-['Nunito_Sans'] ${className}`}
//         >
//             <Box className="absolute top-[20px] left-[20px]">
//                 <HamburgerMenu />
//             </Box>
//             <section className="w-full max-w-[393px] flex flex-col items-center !pt-0 !pb-[84px] box-border gap-[27px] text-center text-[32px] text-[#000] font-[Raleway]">
//                 <Box className="flex flex-col items-center gap-[15px]">
//                     <Typography
//                         className="!m-0 relative"
//                         variant="inherit"
//                         variantMapping={{ inherit: "h1" }}
//                         sx={{ fontWeight: "700", letterSpacing: "0.3px" }}
//                     >
//                         Тарифы
//                     </Typography>
//                 </Box>
//
//                 <TariffComponentMobile
//                     title="Старт"
//                     price={750}
//                     color="#004dff"
//                     totalResponses={200}
//                     userInfo={userInfo}
//                     features={[
//                         "50 откликов в день",
//                         "подбор вакансий под резюме",
//                         "действителен 14 дней"
//                     ]}
//                 />
//
//                 <TariffComponentMobile
//                     title="Продвинутый"
//                     price={1550}
//                     color="#53b7a9"
//                     totalResponses={500}
//                     userInfo={userInfo}
//                     features={[
//                         "100 откликов в день",
//                         "подбор вакансий под резюме",
//                         "генерация и добавление сопроводительных писем",
//                         "действителен 30 дней"
//                     ]}
//                 />
//
//                 <TariffComponentMobile
//                     title="Премиум"
//                     price={2900}
//                     color="#000"
//                     totalResponses={1500}
//                     userInfo={userInfo}
//                     features={[
//                         "200 откликов в день",
//                         "подбор вакансий под резюме",
//                         "генерация и добавление сопроводительных писем",
//                         "действителен 60 дней"
//                     ]}
//                 />
//             </section>
//         </Box>
//     );
// };
//
// export default TarifsDashboardMobile;

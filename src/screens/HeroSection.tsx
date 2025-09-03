import type {JSX} from "react";

export const HeroSection = (): JSX.Element => {
    return (
        <section className="flex flex-col w-full max-w-[825px] items-start gap-12 relative">
            <div className="inline-flex flex-col items-start justify-center gap-[58px] h-[550px] relative flex-[0_0_auto]">
                <h1 className="relative w-full max-w-[611px] [font-family:'Nunito_Sans',Helvetica] font-normal text-transparent text-[88px] tracking-[0] leading-[88px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
          <span className="font-bold text-[#7b5cdc] underline">
            Работа мечты <br />
          </span>

                    <span className="font-semibold text-black underline">
            быстрее, чем
            <br />
            вы думаете
          </span>
                </h1>

                <p className="relative w-full max-w-[633px] [font-family:'Nunito_Sans',Helvetica] font-medium text-black text-[32px] tracking-[0] leading-[normal] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
                    Cadra создаёт сильное резюме и откликается на сотни вакансий HH.
                    Больше приглашений — меньше рутины.
                </p>
            </div>
        </section>
    );
};

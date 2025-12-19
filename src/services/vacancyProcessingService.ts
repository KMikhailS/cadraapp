import api from "./api.ts";

export interface VacancyProcessingCallbacks {
    onProgressUpdate: (progress: number, currentApplying: number) => void;
    onPhaseChange: (phase: 'idle' | 'searching' | 'applying' | 'error' | 'no_vacancies' | 'completed') => void;
    onError: (message: string) => void;
    onCompletion: (appliedVacancies: number) => void;
    onAppliedVacanciesUpdate: (count: number) => void;
    onApplyMessage?: (message: string) => void;
}

export class VacancyProcessingService {
    private statusIntervalRef: number | null = null;

    /**
     * Проверка статуса процесса отправки откликов
     * @returns true если нужно продолжать опрос, false если процесс завершен
     */
    async checkStatus(
        processId: string,
        vacanciesCount: number,
        callbacks: VacancyProcessingCallbacks
    ): Promise<boolean> {
        try {
            const statusResponse = await api.get(`vacancies/apply-status/${processId}`);
            const { status, message, appliedVacancies } = statusResponse.data;

            if (status === 'PROCESS') {
                // Обновляем прогресс на основе appliedVacancies
                const applied = appliedVacancies || 0;
                const progressValue = vacanciesCount > 0 ? (applied / vacanciesCount) * 100 : 0;
                callbacks.onProgressUpdate(Math.min(progressValue, 100), applied);
                return true; // Продолжаем опрос
            } else if (status === 'COMPLETED') {
                // Получаем финальный статус с точным количеством откликов
                try {
                    const finalStatusResponse = await api.get(`vacancies/final-status/${processId}`);
                    const { appliedVacancies: finalAppliedVacancies } = finalStatusResponse.data;

                    callbacks.onProgressUpdate(100, finalAppliedVacancies || vacanciesCount);
                    callbacks.onAppliedVacanciesUpdate(finalAppliedVacancies || 0);
                    callbacks.onPhaseChange('completed');
                    callbacks.onCompletion(finalAppliedVacancies || 0);
                } catch (error) {
                    console.error('Ошибка при получении финального статуса:', error);
                    // В случае ошибки используем данные из текущего ответа
                    callbacks.onProgressUpdate(100, appliedVacancies || vacanciesCount);
                    callbacks.onAppliedVacanciesUpdate(appliedVacancies || 0);
                    callbacks.onPhaseChange('completed');
                    callbacks.onCompletion(appliedVacancies || 0);
                }
                return false; // Прекращаем опрос
            } else if (status === 'ERROR') {
                // Показываем ошибку
                callbacks.onPhaseChange('error');
                callbacks.onError(message || 'Произошла ошибка при отправке откликов');
                return false; // Прекращаем опрос
            }
        } catch (error) {
            console.error('Ошибка при проверке статуса:', error);
            callbacks.onPhaseChange('error');
            callbacks.onError('Произошла ошибка при проверке статуса');
            return false; // Прекращаем опрос
        }
        return false;
    }

    /**
     * Запуск процесса отправки откликов
     */
    async handleApply(
        resumeId: string,
        callbacks: VacancyProcessingCallbacks & {
            onSearchStart: () => void;
            onVacanciesFound: (vacancyIds: number[], count: number) => void;
            onApplyingStart: (processId: string) => void;
        }
    ): Promise<void> {
        callbacks.onSearchStart();
        callbacks.onPhaseChange('searching');

        try {
            // Первый запрос - получение списка вакансий
            const availableResponse = await api.get(`vacancies/available/${resumeId}`);
            const { vacancyIds: fetchedVacancyIds, vacanciesCount } = availableResponse.data;

            callbacks.onVacanciesFound(fetchedVacancyIds, vacanciesCount);

            // Проверка на отсутствие вакансий
            if (vacanciesCount === 0) {
                callbacks.onPhaseChange('no_vacancies');
                return;
            }

            callbacks.onPhaseChange('applying');
            callbacks.onProgressUpdate(0, 0);

            // Второй запрос - отправка откликов
            const applyResponse = await api.post(`vacancies/apply/all/${resumeId}`, {
                vacancyIds: fetchedVacancyIds
            });
            const { processId: newProcessId, message } = applyResponse.data;

            // Проверяем наличие сообщения из бэкенда
            if (message && message.trim() !== '') {
                // Если есть сообщение, останавливаем процесс и не продолжаем опрос
                callbacks.onPhaseChange('idle');
                if (callbacks.onApplyMessage) {
                    callbacks.onApplyMessage(message);
                }
                return;
            }

            // Проверяем наличие processId перед продолжением
            if (!newProcessId) {
                callbacks.onPhaseChange('error');
                callbacks.onError('Не удалось запустить процесс отправки откликов');
                return;
            }

            callbacks.onApplyingStart(newProcessId);

            // Запускаем опрос статуса каждую секунду
            const statusInterval = setInterval(async () => {
                const shouldContinue = await this.checkStatus(newProcessId, vacanciesCount, callbacks);
                if (!shouldContinue && this.statusIntervalRef) {
                    clearInterval(this.statusIntervalRef);
                    this.statusIntervalRef = null;
                }
            }, 1000);

            this.statusIntervalRef = statusInterval;

            // Первая проверка статуса сразу после отправки
            const shouldContinue = await this.checkStatus(newProcessId, vacanciesCount, callbacks);
            if (!shouldContinue && this.statusIntervalRef) {
                clearInterval(this.statusIntervalRef);
                this.statusIntervalRef = null;
            }
        } catch (error) {
            console.error('Ошибка при получении списка вакансий или отправке откликов:', error);
            callbacks.onPhaseChange('error');
            callbacks.onError('Произошла ошибка при обработке запроса');
        }
    }

    /**
     * Остановка процесса отправки откликов
     */
    async handleStop(
        processId: string,
        vacancyIds: number[],
        resumeId: string,
        callbacks: {
            onPaused: () => void;
            onError: (message: string) => void;
        }
    ): Promise<void> {
        try {
            await api.post(`vacancies/apply-status/${processId}`, {
                status: "STOPPED",
                vacancyIds: vacancyIds,
                resumeId: resumeId
            });

            // Остановить интервал опроса
            if (this.statusIntervalRef) {
                clearInterval(this.statusIntervalRef);
                this.statusIntervalRef = null;
            }

            callbacks.onPaused();
        } catch (error) {
            console.error('Ошибка при остановке отправки:', error);
            callbacks.onError('Ошибка при остановке отправки');
        }
    }

    /**
     * Продолжение процесса отправки откликов
     */
    async handleContinue(
        processId: string,
        vacancyIds: number[],
        resumeId: string,
        foundVacancies: number,
        callbacks: VacancyProcessingCallbacks & {
            onResumed: () => void;
        }
    ): Promise<void> {
        try {
            // Получить текущий статус для определения уже обработанных вакансий
            const statusResponse = await api.get(`vacancies/apply-status/${processId}`);
            const { appliedVacancies, processedVacancyIds: processedIdsStr } = statusResponse.data;
            const processedCount = appliedVacancies || 0;

            // Парсим строку с обработанными ID в Set для быстрой проверки
            const processedIdsSet = new Set<number>();
            if (processedIdsStr && processedIdsStr.trim() !== '') {
                processedIdsStr.split(',').forEach((id: string) => {
                    const numId = parseInt(id.trim(), 10);
                    if (!isNaN(numId)) {
                        processedIdsSet.add(numId);
                    }
                });
            }

            // Фильтруем только необработанные вакансии по их ID
            const remainingVacancyIds = vacancyIds.filter(id => !processedIdsSet.has(id));

            console.log(`Продолжение отправки: всего вакансий ${vacancyIds.length}, обработано ${processedCount} (IDs: ${processedIdsStr}), осталось ${remainingVacancyIds.length}`);

            // Если все вакансии уже обработаны, завершить процесс
            if (remainingVacancyIds.length === 0) {
                console.log('Все вакансии уже обработаны');
                callbacks.onPhaseChange('completed');
                callbacks.onCompletion(processedCount);
                return;
            }

            await api.post(`vacancies/apply-status/${processId}`, {
                status: "PROCESS",
                vacancyIds: remainingVacancyIds,  // Отправляем только необработанные
                resumeId: resumeId
            });

            callbacks.onResumed();

            // Возобновить опрос статуса
            const interval = setInterval(async () => {
                const shouldContinue = await this.checkStatus(processId, foundVacancies, callbacks);
                if (!shouldContinue && this.statusIntervalRef) {
                    clearInterval(this.statusIntervalRef);
                    this.statusIntervalRef = null;
                }
            }, 1000);

            this.statusIntervalRef = interval;

            // Первая проверка сразу
            const shouldContinue = await this.checkStatus(processId, foundVacancies, callbacks);
            if (!shouldContinue && this.statusIntervalRef) {
                clearInterval(this.statusIntervalRef);
                this.statusIntervalRef = null;
            }
        } catch (error) {
            console.error('Ошибка при продолжении отправки:', error);
            callbacks.onError('Ошибка при продолжении отправки');
        }
    }

    /**
     * Завершение процесса отправки откликов
     */
    async handleComplete(
        processId: string,
        resumeId: string,
        appliedVacancies: number,
        currentApplying: number,
        callbacks: {
            onCompletion: (count: number) => void;
            onError: (message: string) => void;
        }
    ): Promise<void> {
        try {
            await api.post(`vacancies/apply-status/${processId}`, {
                status: "COMPLETED",
                resumeId: resumeId
            });

            // Остановить интервал
            if (this.statusIntervalRef) {
                clearInterval(this.statusIntervalRef);
                this.statusIntervalRef = null;
            }

            // Показать диалог завершения
            callbacks.onCompletion(appliedVacancies || currentApplying);
        } catch (error) {
            console.error('Ошибка при завершении отправки:', error);
            callbacks.onError('Ошибка при завершении отправки');
        }
    }

    /**
     * Восстановление опроса статуса для существующего процесса
     * (используется при возврате на страницу с активным процессом)
     */
    resumeStatusPolling(
        processId: string,
        foundVacancies: number,
        callbacks: VacancyProcessingCallbacks
    ): void {
        // Очищаем любой существующий интервал
        if (this.statusIntervalRef) {
            clearInterval(this.statusIntervalRef);
        }

        // Запускаем опрос статуса
        const interval = setInterval(async () => {
            const shouldContinue = await this.checkStatus(processId, foundVacancies, callbacks);
            if (!shouldContinue && this.statusIntervalRef) {
                clearInterval(this.statusIntervalRef);
                this.statusIntervalRef = null;
            }
        }, 1000);

        this.statusIntervalRef = interval;

        // Первая проверка сразу
        this.checkStatus(processId, foundVacancies, callbacks).then(shouldContinue => {
            if (!shouldContinue && this.statusIntervalRef) {
                clearInterval(this.statusIntervalRef);
                this.statusIntervalRef = null;
            }
        });
    }

    /**
     * Очистка ресурсов (вызывать при размонтировании компонента)
     */
    cleanup(): void {
        if (this.statusIntervalRef) {
            clearInterval(this.statusIntervalRef);
            this.statusIntervalRef = null;
        }
    }
}

// Экспортируем синглтон для удобства использования
export const vacancyProcessingService = new VacancyProcessingService();

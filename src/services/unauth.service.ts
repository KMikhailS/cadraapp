import type {Tariff} from "../types/auth.types.ts";
import axios from "axios";

const API_URL = import.meta.env.VITE_APP_API_URL || 'http://localhost:8080';

export class UnauthService {
    static async fetchActiveTariffs(): Promise<Tariff[]> {

        const response = await axios.get(`${API_URL}/tariffs/active`, {
            headers: {
                'Content-Type': 'application/json',
            }
        });
        const tariffs = response.data;

        return tariffs.map((tariff: Tariff) => ({
            id: tariff.id.toString(),
            name: tariff.name,
            price: tariff.price.toString(),
            color: tariff.color,
            maxResponses: tariff.maxResponses.toString(),
            description: tariff.description,
            features: tariff.features || []
        }));
    }
}

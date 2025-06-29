import { $http } from "./$http"
import { getHttpErrorMessage } from "@/utils/$http";
import toast from "@/libs/toast";
import { IHmoPayload, IHmoProvider } from "@/interfaces/hmo";
import ApiService from "./api.service";
import { IPaginationMeta } from "@/interfaces/general";

export interface IHmoData {
    meta: IPaginationMeta;
    data: IHmoProvider[];
  }

class HMOService {
    async getHMOProviders() {
        return ApiService.get("/hmo")
    }

    async updateHMO(payload: IHmoPayload) {
        return ApiService.post<IHmoData>("/hmo/verify", payload)
    }
}

const hmoService = new HMOService();

export default hmoService;

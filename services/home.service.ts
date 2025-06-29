import { $http } from "./$http"
import { getHttpErrorMessage } from "@/utils/$http";
import toast from "@/libs/toast";

class HomeService {
    async getCategories() {
        try {
            const res = await $http.get("/enums/categories")
            if (res?.status === 200) {
                return res?.data?.data
            }
        } catch (error: any) {
            const message = getHttpErrorMessage(error)
            toast.error(message)
        }
        return null

    }

    async getSpecializations() {
        try {
            const res = await $http.get("/enums/specializations")
            if (res?.status === 200) {
                return res?.data
            }
        } catch (error: any) {
            const message = getHttpErrorMessage(error)
            toast.error(message)
        }
        return null
    }

    async getTopSpecialists() {
        try {
            const res = await $http.get("/enums/top-specialists")
            if (res?.status === 200) {
                return res?.data && res?.data
            } else {
                toast.error("Could not get top specialists")
            }
        } catch (error: any) {
            const message = getHttpErrorMessage(error)
            toast.error(message)
        }
        return null
    }
}

const homeService = new HomeService();

export default homeService;

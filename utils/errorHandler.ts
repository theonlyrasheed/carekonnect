export const validationToFormError = (data: Record<string, any>[], defaultV: any={}) =>{
    if (!data || !Array.isArray(data)) {
        return defaultV
    }
    return data.reduce((acc, cur)=>{
        return {
            ...acc, 
            [cur.field]: cur.message
        }
    }, {})
}
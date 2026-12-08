export interface HospitalVO {
    id: number;
    hospital_name: string;
    hospital_address: string;
    hospital_latitude: number;
    hospital_longitude: number;

    hospital_type:
        | "상급종합병원"
        | "종합병원"
        | "병원"
        | "의원"
        | "조산원";

    hospital_phone: string | null;
    hospital_night_service: boolean | null;

    from_delivery_list: boolean;
    from_obgyn_list: boolean;
}

export interface MapFacility {
    id: number;
    name: string;
    address: string;
    latitude: number;
    longitude: number;
    phone: string | null;

    nightService: boolean | null;
    isDeliveryHospital: boolean;
    hasNestepDoctor: boolean;
}

export type FacilityFilter = "all" | "delivery" | "nestep";
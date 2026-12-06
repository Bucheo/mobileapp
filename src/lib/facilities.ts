import type {
    HospitalVO,
    MapFacility,
} from "@/types/facilities/facilities.type";

function toMapFacility(
    hospital: HospitalVO,
    hasNestepDoctor: boolean
): MapFacility {
    return {
        id: hospital.id,
        name: hospital.hospital_name,
        address: hospital.hospital_address,
        latitude: hospital.hospital_latitude,
        longitude: hospital.hospital_longitude,
        phone: hospital.hospital_phone,
        nightService: hospital.hospital_night_service ?? null,

        isDeliveryHospital: hospital.from_delivery_list,
        hasNestepDoctor,
    };
}

export function mergeMapFacilities(
    deliveryHospitals: HospitalVO[],
    nestepHospitals: HospitalVO[]
): MapFacility[] {
    const byId = new Map<number, MapFacility>();

    for (const hospital of deliveryHospitals) {
        byId.set(hospital.id, toMapFacility(hospital, false));
    }

    for (const hospital of nestepHospitals) {
        const existing = byId.get(hospital.id);

        if (existing) {
            existing.hasNestepDoctor = true;
            existing.nightService ??= hospital.hospital_night_service ?? null;
        } else {
            byId.set(hospital.id, toMapFacility(hospital, true));
        }
    }

    return [...byId.values()].filter(
        (hospital) =>
            Number.isFinite(hospital.latitude) &&
            Number.isFinite(hospital.longitude) &&
            hospital.latitude >= -90 &&
            hospital.latitude <= 90 &&
            hospital.longitude >= -180 &&
            hospital.longitude <= 180
    );
}
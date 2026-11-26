import {api} from "./api";
import type {PageResponse, Locations, Tickets} from "../types";

export async function getLocations(page: number, size: number) {
    const response = await api.get<PageResponse<Locations>>(`/locations?page=${page}&size=${size}`);
    return response.data;
}

export async function getTickets(page: number, size: number) {
    const response = await api.get<PageResponse<Tickets>>(`/tickets?page=${page}&size=${size}`);
    return response.data;
}
        
export async function performAction(id: number, data: {text:string}) {
    const response = await api.post(`/locations/${id}/action`, data);
    return response.data;
    
}

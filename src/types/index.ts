export interface PageResponse<T> {
items: T[];
page: number;
size: number;
totalItems: number;
totalPages: number;

}

export interface Locations{
id: number;
name: string;
building: string;
floor: number;
status: string;
description: string;

}

export interface Tickets{
id: number;
resourceId: number;
resourceName: string;
description: string;
status: string;

}
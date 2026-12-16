import { Prisma } from '@prisma/client';

// Type for creating a room (payload)
export interface ICreateRoomPayload {
  roomNumber: string;
  propertyId: number;
  categoryId?: number;
  capacity?: number;
  pricePerNight?: number;
  amenities?: string[];
  status?: string;
}

// Type for updating a room
export interface IUpdateRoomPayload {
  roomNumber?: string;
  categoryId?: number;
  capacity?: number;
  pricePerNight?: number;
  amenities?: string[];
  status?: string;
  images?: string[];
}

// Prisma RoomWhereInput type for getAllRooms filtering
export type RoomWhereInput = Prisma.RoomWhereInput & {
  status?: string | null;
};

// Room status enum (based on common usage in the codebase)
export enum RoomStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  MAINTENANCE = 'maintenance',
  OUT_OF_SERVICE = 'out_of_service',
}
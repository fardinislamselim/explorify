import { prisma } from '../../lib/prisma';
import { ApiError } from '../../errors/ApiError';
import { uploadToCloudinary } from '../../utils/cloudinary';

const createRoom = async (
  payload: any,
  files?: Express.Multer.File[]
) => {
  const existingRoom = await prisma.room.findFirst({
    where: {
      roomNumber: payload.roomNumber,
      propertyId: payload.propertyId,
      isDeleted: false,
    },
  });

  if (existingRoom) {
    throw new ApiError(409, 'Room number already exists in this property');
  }

  const imageUrls: string[] = [];
  if (files && Array.isArray(files) && files.length > 0) {
    for (const file of files) {
      const url = await uploadToCloudinary(file.buffer, 'explorify/rooms');
      imageUrls.push(url);
    }
  }

  const room = await prisma.room.create({
    data: {
      ...payload,
      amenities: payload.amenities ?? [],
      images: imageUrls,
    },
  });

  return room;
};

const getAllRooms = async (query: Record<string, unknown>) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const status = query.status as string | undefined;
  const propertyId = query.propertyId ? Number(query.propertyId) : undefined;
  const categoryId = query.categoryId as string | undefined;
  const capacity = query.capacity ? Number(query.capacity) : undefined;
  const minPrice = query.minPrice ? Number(query.minPrice) : undefined;
  const maxPrice = query.maxPrice ? Number(query.maxPrice) : undefined;
  const searchTerm = query.searchTerm as string | undefined;

  const whereConditions: any = {
    isDeleted: false,
  };

  if (status) {
    whereConditions.status = status;
  }

  if (propertyId) {
    whereConditions.propertyId = propertyId;
  }

  if (categoryId) {
    whereConditions.categoryId = categoryId;
  }

  if (capacity !== undefined && !Number.isNaN(capacity)) {
    whereConditions.capacity = { gte: capacity };
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    whereConditions.pricePerNight = {
      ...(minPrice !== undefined && !Number.isNaN(minPrice) ? { gte: minPrice } : {}),
      ...(maxPrice !== undefined && !Number.isNaN(maxPrice) ? { lte: maxPrice } : {}),
    };
  }

  if (searchTerm) {
    whereConditions.OR = [
      { roomNumber: { contains: searchTerm, mode: 'insensitive' } },
    ];
  }

  const [rooms, total] = await Promise.all([
    prisma.room.findMany({
      where: whereConditions,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: {
        createdAt: 'desc',
      },
    }),
    prisma.room.count({
      where: whereConditions,
    }),
  ]);

  return {
    meta: {
      page,
      limit,
      total,
      totalPage: Math.ceil(total / limit),
    },
    data: rooms,
  };
};

const getSingleRoom = async (id: string) => {
  const room = await prisma.room.findFirst({
    where: { id, isDeleted: false },
  });

  if (!room) {
    throw new ApiError(404, 'Room not found');
  }

  return room;
};

const updateRoom = async (
  id: string,
  payload: any,
  files?: Express.Multer.File[]
) => {
  const existingRoom = await prisma.room.findFirst({
    where: { id, isDeleted: false },
  });

  if (!existingRoom) {
    throw new ApiError(404, 'Room not found');
  }

  const newImageUrls: string[] = [];
  if (files && Array.isArray(files) && files.length > 0) {
    for (const file of files) {
      const url = await uploadToCloudinary(file.buffer, 'explorify/rooms');
      newImageUrls.push(url);
    }
  }

  const room = await prisma.room.update({
    where: { id },
    data: {
      ...payload,
    },
  });

  return room;
};

const deleteRoom = async (id: string) => {
  const existingRoom = await prisma.room.findFirst({
    where: { id, isDeleted: false },
  });

  if (!existingRoom) {
    throw new ApiError(404, 'Room not found');
  }

  const room = await prisma.room.delete({
    where: { id },
  });

  return room;
};

export const RoomService = {
  createRoom,
  getAllRooms,
  getSingleRoom,
  updateRoom,
  deleteRoom,
};

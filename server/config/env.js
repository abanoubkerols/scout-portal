import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });
dotenv.config();

const sectorIds = ['cubs', 'lions', 'beginners', 'advanced', 'rovers'];

export const config = {
  port: Number(process.env.API_PORT || process.env.PORT || 3001),
  mongoUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  origins: process.env.CLIENT_ORIGIN?.split(',').map((origin) => origin.trim()) ?? [],
  sectorIds: new Set(sectorIds),
  leaderInvites: Object.fromEntries(
    sectorIds.map((sectorId) => [sectorId, process.env[`SCOUT_LEADER_INVITE_${sectorId.toUpperCase()}`]])
  ),
};
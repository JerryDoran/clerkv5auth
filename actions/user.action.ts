'use server';
import User from '@/models/user.model';
import { dbConnect } from '@/lib/db';

export async function createUser(data: any) {
  try {
    await dbConnect();
    const newUser = await User.create(data);
    return JSON.parse(JSON.stringify(newUser));
  } catch (error) {
    console.log(error);
  }
}

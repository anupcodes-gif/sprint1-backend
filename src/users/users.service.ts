import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import bcrypt from 'bcryptjs';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto.js';
import { User } from './schemas/user.schema.js';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private readonly userModel: Model<User>) {}

  async register({ name, email, password }: CreateUserDto) {
    const normalizedEmail = email.toLowerCase();

    if (await this.userModel.exists({ email: normalizedEmail })) {
      throw new ConflictException('Email is already registered');
    }

    const passwordHash = await bcrypt.hash(password, 12);

    try {
      const user = await this.userModel.create({
        name,
        email: normalizedEmail,
        password: passwordHash,
      });
      const { password: _omitted, ...safeUser } = user.toObject();
      return safeUser;
    } catch (error) {
      // two requests with the same email can both pass the check above
      if ((error as { code?: number }).code === 11000) {
        throw new ConflictException('Email is already registered');
      }
      throw error;
    }
  }
}

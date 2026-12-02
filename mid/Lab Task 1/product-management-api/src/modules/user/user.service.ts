import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as argon2 from "argon2";
import { User } from "./entities/user.entity";
import { CreateUserDto, UpdateUserDto } from "./dto/user.dto";

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async getUsers() {
    try {
      return await this.userRepository.find();
    } catch (error) {
      throw error;
    }
  }

  async getUserById(id: string) {
    try {
      const user = await this.userRepository.findOne({ where: { id } });
      if (!user) {
        throw new NotFoundException("User with ID not found");
      }
      return user;
    } catch (error) {
      throw error;
    }
  }

  async createUser(dto: CreateUserDto) {
    try {
      await this.ensureEmailIsFree(dto.email);
      const user = this.userRepository.create({
        ...dto,
        password: await argon2.hash(dto.password),
      });
      const saved = await this.userRepository.save(user);
      return await this.getUserById(saved.id);
    } catch (error) {
      throw error;
    }
  }

  async updateUser(id: string, dto: UpdateUserDto) {
    try {
      const user = await this.getUserById(id);
      if (dto.email && dto.email !== user.email) {
        await this.ensureEmailIsFree(dto.email);
      }
      const changes = { ...dto };
      if (dto.password) {
        changes.password = await argon2.hash(dto.password);
      }
      Object.assign(user, changes);
      await this.userRepository.save(user);
      return await this.getUserById(id);
    } catch (error) {
      throw error;
    }
  }

  async deleteUser(id: string) {
    try {
      await this.getUserById(id);
      await this.userRepository.delete({ id });
      return { message: "User deleted successfully", id };
    } catch (error) {
      throw error;
    }
  }

  private async ensureEmailIsFree(email: string) {
    const existing = await this.userRepository.findOne({ where: { email } });
    if (existing) {
      throw new ConflictException("Email is already in use");
    }
  }
}

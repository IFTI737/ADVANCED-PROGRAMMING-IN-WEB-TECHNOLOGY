import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  ValidationPipe,
} from "@nestjs/common";
import { UserService } from "./user.service";
import { CreateUserDto, UpdateUserDto } from "./dto/user.dto";

@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async getUsers() {
    return await this.userService.getUsers();
  }

  @Get(":id")
  async getUserById(@Param("id", ParseUUIDPipe) id: string) {
    return await this.userService.getUserById(id);
  }

  @Post()
  async createUser(@Body(ValidationPipe) dto: CreateUserDto) {
    return await this.userService.createUser(dto);
  }

  @Patch(":id")
  async updateUser(
    @Param("id", ParseUUIDPipe) id: string,
    @Body(ValidationPipe) dto: UpdateUserDto,
  ) {
    return await this.userService.updateUser(id, dto);
  }

  @Delete(":id")
  async deleteUser(@Param("id", ParseUUIDPipe) id: string) {
    return await this.userService.deleteUser(id);
  }
}

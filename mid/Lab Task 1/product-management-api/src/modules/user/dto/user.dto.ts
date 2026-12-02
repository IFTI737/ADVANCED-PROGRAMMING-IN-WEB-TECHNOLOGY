import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from "class-validator";
import { Role } from "@/common/enums/role.enum";

const ROLES = [Role.ADMIN, Role.USER, Role.OPERATOR];

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: "Name is mandatory" })
  name!: string;

  @IsEmail({}, { message: "Email must be valid" })
  email!: string;

  @IsString()
  @MinLength(6, { message: "Password must be at least 6 characters" })
  password!: string;

  @IsOptional()
  @IsIn(ROLES)
  role?: string;
}

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  name?: string;

  @IsOptional()
  @IsEmail({}, { message: "Email must be valid" })
  email?: string;

  @IsOptional()
  @IsString()
  @MinLength(6, { message: "Password must be at least 6 characters" })
  password?: string;

  @IsOptional()
  @IsIn(ROLES)
  role?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

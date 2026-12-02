import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "users" })
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  // Never selected by default, so it is not leaked in API responses
  @Column({ select: false })
  password!: string;

  @Column({ default: "ROLE_USER" })
  role!: string;

  @Column({ name: "is_active", default: true })
  isActive!: boolean;
}

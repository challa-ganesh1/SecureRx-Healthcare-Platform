
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    email: string;

    @Column()
    passwordHash: string;

    @Column()
    role: string; // 'super_admin' | 'hospital_admin' | 'doctor' | 'patient' | 'pharmacist'

    @Column({ default: true })
    isMfaEnabled: boolean;

    @Column({ nullable: true })
    mfaSecret: string;

    @Column({ nullable: true })
    hospitalId: string;

    @CreateDateColumn()
    createdAt: Date;
}

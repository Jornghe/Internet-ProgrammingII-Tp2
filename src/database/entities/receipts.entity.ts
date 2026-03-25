import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Receipt {
  @PrimaryGeneratedColumn('uuid')
  receiptId: string;

  @Column()
  name: string;

  @Column('decimal')
  price: number;

  @Column()
  issuedAt: Date;
}
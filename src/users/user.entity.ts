import { Exclude } from 'class-transformer';

import { Entity, PrimaryGeneratedColumn,Column } from 'typeorm'; // Entity هي ل تحويل الكلاس لجدول /column تحويل العمود للجدول

@Entity('users')
export class User { //هذا الكلاس ال user كل اشي تتحول لعمود بجدول ال user 
  @PrimaryGeneratedColumn() //primary key للجدول 
  id!: number;

  @Column()
  name!: string; // اسم الcolumn رح يكون  

  @Column({ unique: true })
  email!: string; // column رح يكون اسمه email 

  @Column()
  password!: string; // رح يكون الcolumn  اسمه password 

  @Column({ default: false })
  welcomeEmailSent!: boolean;// نحدّثه من الوركر بعد الإرسال
}

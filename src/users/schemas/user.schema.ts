import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @Prop()
  name: string;

  @Prop()
  password: string;
  
  @Prop({ default: 'staff'})
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);

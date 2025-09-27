import { prop, getModelForClass } from '@typegoose/typegoose';

export class Task {
  @prop({ required: true })
  public title!: string;

  @prop({ default: false })
  public completed?: boolean;
}

export const TaskModel = getModelForClass(Task);
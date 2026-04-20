import {
  Schema,
  model,
  models,
  Types,
  type HydratedDocument,
  type Model,
} from "mongoose";
import { Event } from "./event.model";

interface BookingFields {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

type BookingDocument = HydratedDocument<BookingFields>;
type BookingModel = Model<BookingFields>;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const bookingSchema = new Schema<BookingFields, BookingModel>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "Event is required."],
      index: true,
    },
    email: {
      type: String,
      required: [true, "Email is required."],
      trim: true,
      lowercase: true,
      validate: {
        validator: (value: string): boolean => emailRegex.test(value.trim()),
        message: "Email must be a valid email address.",
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

bookingSchema.index({ eventId: 1 });

bookingSchema.pre("save", async function preSave(this: BookingDocument) {
  // Only hit the database when the referenced event changed for this save.
  if (this.isModified("eventId") || this.isNew) {
    const eventExists = await Event.exists({ _id: this.eventId });

    if (!eventExists) {
      throw new Error("Cannot create a booking for a non-existent event.");
    }
  }
});

export const Booking =
  (models.Booking as BookingModel | undefined) ??
  model<BookingFields, BookingModel>("Booking", bookingSchema);

export type { BookingDocument, BookingFields };

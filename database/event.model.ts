import {
  Schema,
  model,
  models,
  type HydratedDocument,
  type Model,
  type SchemaTypeOptions,
} from "mongoose";

interface EventFields {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

type EventDocument = HydratedDocument<EventFields>;
type EventModel = Model<EventFields>;

const isNonEmptyString = (value: string): boolean => value.trim().length > 0;

const normalizeStringArray = (values: string[]): string[] =>
  values.map((value) => value.trim()).filter(Boolean);

const normalizeTime = (input: string): string => {
  const value = input.trim();
  const twelveHourMatch = value.match(
    /^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i,
  );

  if (twelveHourMatch) {
    const rawHours = Number(twelveHourMatch[1]);
    const rawMinutes = Number(twelveHourMatch[2] ?? "00");
    const meridiem = twelveHourMatch[3].toUpperCase();

    if (
      rawHours < 1 ||
      rawHours > 12 ||
      rawMinutes < 0 ||
      rawMinutes > 59
    ) {
      throw new Error("Time must be a valid 12-hour or 24-hour value.");
    }

    const hours =
      meridiem === "AM"
        ? rawHours % 12
        : rawHours % 12 === 0
          ? 12
          : (rawHours % 12) + 12;

    return `${String(hours).padStart(2, "0")}:${String(rawMinutes).padStart(2, "0")}`;
  }

  const twentyFourHourMatch = value.match(/^(\d{1,2}):(\d{2})$/);

  if (!twentyFourHourMatch) {
    throw new Error("Time must be in HH:mm or h:mm AM/PM format.");
  }

  const hours = Number(twentyFourHourMatch[1]);
  const minutes = Number(twentyFourHourMatch[2]);

  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    throw new Error("Time must be a valid 12-hour or 24-hour value.");
  }

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

const normalizeDateToIso = (input: string): string => {
  const parsedDate = new Date(input.trim());

  if (Number.isNaN(parsedDate.getTime())) {
    throw new Error("Date must be a valid date string.");
  }

  return parsedDate.toISOString();
};

const toSlug = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const requiredStringField = (
  fieldName: string,
): SchemaTypeOptions<string> => ({
  type: String,
  required: [true, `${fieldName} is required.`],
  trim: true,
  validate: {
    validator: isNonEmptyString,
    message: `${fieldName} cannot be empty.`,
  },
});

const requiredStringArrayField = (
  fieldName: string,
): SchemaTypeOptions<string[]> => ({
  type: [String],
  required: [true, `${fieldName} is required.`],
  set: normalizeStringArray,
  validate: {
    validator: (values: string[] | undefined): boolean =>
      Array.isArray(values) &&
      values.length > 0 &&
      values.every((value) => isNonEmptyString(value)),
    message: `${fieldName} must contain at least one non-empty value.`,
  },
});

const eventSchema = new Schema<EventFields, EventModel>(
  {
    title: requiredStringField("Title"),
    slug: {
      type: String,
      unique: true,
      index: true,
      trim: true,
    },
    description: requiredStringField("Description"),
    overview: requiredStringField("Overview"),
    image: requiredStringField("Image"),
    venue: requiredStringField("Venue"),
    location: requiredStringField("Location"),
    date: requiredStringField("Date"),
    time: requiredStringField("Time"),
    mode: requiredStringField("Mode"),
    audience: requiredStringField("Audience"),
    agenda: requiredStringArrayField("Agenda"),
    organizer: requiredStringField("Organizer"),
    tags: requiredStringArrayField("Tags"),
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

eventSchema.index({ slug: 1 }, { unique: true });

eventSchema.pre("save", async function preSave(this: EventDocument) {
  // Keep the slug in sync with the title, but only when the title changes.
  if (this.isModified("title") || !this.slug) {
    const slug = toSlug(this.title);

    if (!slug) {
      throw new Error("Title must contain letters or numbers for slug generation.");
    }

    this.slug = slug;
  }

  // Store date and time in a predictable format for reads and comparisons.
  if (this.isModified("date")) {
    this.date = normalizeDateToIso(this.date);
  }

  if (this.isModified("time")) {
    this.time = normalizeTime(this.time);
  }
});

export const Event =
  (models.Event as EventModel | undefined) ??
  model<EventFields, EventModel>("Event", eventSchema);

export type { EventDocument, EventFields };

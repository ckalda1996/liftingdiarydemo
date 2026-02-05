import { relations } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  numeric,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";


// Workouts table - top-level entity representing a single workout session
export const workoutsTable = pgTable(
  "workouts",
  {
    id: serial().primaryKey(),
    userId: varchar({ length: 255 }).notNull(), // Clerk user ID
    name: varchar({ length: 255 }), // e.g., "Leg Day"
    notes: text(),
    startedAt: timestamp().notNull().defaultNow(),
    completedAt: timestamp(),
    createdAt: timestamp().notNull().defaultNow(),
  },
  (table) => [index("workouts_user_id_idx").on(table.userId)]
);

// Exercises table - exercise instances within a workout
export const exercisesTable = pgTable(
  "exercises",
  {
    id: serial().primaryKey(),
    workoutId: integer()
      .notNull()
      .references(() => workoutsTable.id, { onDelete: "cascade" }),
    name: varchar({ length: 255 }).notNull(), // e.g., "Bench Press"
    order: integer().notNull().default(0), // display order
    notes: text(),
    createdAt: timestamp().notNull().defaultNow(),
  },
  (table) => [index("exercises_workout_id_idx").on(table.workoutId)]
);

// Sets table - individual sets within an exercise
export const setsTable = pgTable(
  "sets",
  {
    id: serial().primaryKey(),
    exerciseId: integer()
      .notNull()
      .references(() => exercisesTable.id, { onDelete: "cascade" }),
    setNumber: integer().notNull(),
    reps: integer(),
    weight: numeric({ precision: 7, scale: 2 }), // supports decimals like 102.5
    duration: integer(), // seconds, for timed exercises
    distance: numeric({ precision: 10, scale: 2 }), // meters, for cardio
    rpe: integer(), // Rate of Perceived Exertion, 1-10
    completed: boolean().notNull().default(false),
    notes: text(),
    createdAt: timestamp().notNull().defaultNow(),
  },
  (table) => [index("sets_exercise_id_idx").on(table.exerciseId)]
);

// Drizzle relations for type-safe queries
export const workoutsRelations = relations(workoutsTable, ({ many }) => ({
  exercises: many(exercisesTable),
}));

export const exercisesRelations = relations(exercisesTable, ({ one, many }) => ({
  workout: one(workoutsTable, {
    fields: [exercisesTable.workoutId],
    references: [workoutsTable.id],
  }),
  sets: many(setsTable),
}));

export const setsRelations = relations(setsTable, ({ one }) => ({
  exercise: one(exercisesTable, {
    fields: [setsTable.exerciseId],
    references: [exercisesTable.id],
  }),
}));

// TypeScript types (auto-inferred)
export type Workout = typeof workoutsTable.$inferSelect;
export type NewWorkout = typeof workoutsTable.$inferInsert;

export type Exercise = typeof exercisesTable.$inferSelect;
export type NewExercise = typeof exercisesTable.$inferInsert;

export type Set = typeof setsTable.$inferSelect;
export type NewSet = typeof setsTable.$inferInsert;

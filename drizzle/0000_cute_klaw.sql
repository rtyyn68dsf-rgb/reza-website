CREATE TYPE "public"."role" AS ENUM('admin', 'reviewer', 'publisher');--> statement-breakpoint
CREATE TYPE "public"."audit_event_type" AS ENUM('created', 'source_changed', 'score_changed', 'status_changed', 'review_decision', 'published', 'unpublished', 'corrected', 'superseded', 'review_date_changed');--> statement-breakpoint
CREATE TYPE "public"."evidence_grade" AS ENUM('A', 'B', 'C', 'D');--> statement-breakpoint
CREATE TYPE "public"."record_status" AS ENUM('FOUND', 'VERIFICATION_REQUIRED', 'UNDER_REVIEW', 'APPROVED', 'PUBLISH_QUEUED', 'PUBLISHED', 'MONITORING', 'RECHECK_REQUIRED', 'REJECTED', 'CORRECTED', 'SUPERSEDED');--> statement-breakpoint
CREATE TYPE "public"."source_verification_status" AS ENUM('unverified', 'verified', 'disputed');--> statement-breakpoint
CREATE TABLE "account" (
	"userId" text NOT NULL,
	"type" text NOT NULL,
	"provider" text NOT NULL,
	"providerAccountId" text NOT NULL,
	"refresh_token" text,
	"access_token" text,
	"expires_at" text,
	"token_type" text,
	"scope" text,
	"id_token" text,
	"session_state" text,
	CONSTRAINT "account_provider_providerAccountId_pk" PRIMARY KEY("provider","providerAccountId")
);
--> statement-breakpoint
CREATE TABLE "session" (
	"sessionToken" text PRIMARY KEY NOT NULL,
	"userId" text NOT NULL,
	"expires" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_role" (
	"userId" text NOT NULL,
	"role" "role" NOT NULL,
	"grantedAt" timestamp DEFAULT now() NOT NULL,
	"grantedByUserId" text,
	CONSTRAINT "user_role_userId_role_pk" PRIMARY KEY("userId","role")
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text,
	"email" text NOT NULL,
	"emailVerified" timestamp,
	"image" text,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "verificationToken" (
	"identifier" text NOT NULL,
	"token" text NOT NULL,
	"expires" timestamp NOT NULL,
	CONSTRAINT "verificationToken_identifier_token_pk" PRIMARY KEY("identifier","token")
);
--> statement-breakpoint
CREATE TABLE "audit_event" (
	"id" text PRIMARY KEY NOT NULL,
	"recordId" text NOT NULL,
	"eventType" "audit_event_type" NOT NULL,
	"actorUserId" text,
	"actorSystemJob" text,
	"actorRolesSnapshot" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"occurredAt" timestamp DEFAULT now() NOT NULL,
	"recordVersion" integer NOT NULL,
	"oldValue" jsonb,
	"newValue" jsonb,
	"reason" text
);
--> statement-breakpoint
CREATE TABLE "content_correction" (
	"id" text PRIMARY KEY NOT NULL,
	"recordId" text NOT NULL,
	"atVersion" integer NOT NULL,
	"correctedAt" timestamp DEFAULT now() NOT NULL,
	"correctedByUserId" text NOT NULL,
	"reason" text NOT NULL,
	"diffSummary" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "health_record" (
	"id" text PRIMARY KEY NOT NULL,
	"domain" text DEFAULT 'health' NOT NULL,
	"title" text NOT NULL,
	"type" text NOT NULL,
	"topic" text NOT NULL,
	"sourceName" text NOT NULL,
	"sourceUrl" text NOT NULL,
	"sourcePublicationDate" date NOT NULL,
	"discoveredAt" timestamp DEFAULT now() NOT NULL,
	"sourceVerificationStatus" "source_verification_status" DEFAULT 'unverified' NOT NULL,
	"evidenceClass" "evidence_grade",
	"evidenceScore" double precision,
	"evidenceSubcriteria" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"relevanceScore" double precision,
	"summary" text DEFAULT '' NOT NULL,
	"practicalMeaning" text DEFAULT '' NOT NULL,
	"targetAudience" text DEFAULT '' NOT NULL,
	"practicalConsequence" text DEFAULT '' NOT NULL,
	"rezaAnalysis" text DEFAULT '' NOT NULL,
	"limitations" text DEFAULT '' NOT NULL,
	"conflictOfInterest" text,
	"status" "record_status" DEFAULT 'FOUND' NOT NULL,
	"reviewerId" text,
	"reviewedAt" timestamp,
	"publishedAt" timestamp,
	"lastCheckedAt" timestamp,
	"nextReviewAt" date,
	"newUntil" date,
	"version" integer DEFAULT 1 NOT NULL,
	"supersedesId" text,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_role" ADD CONSTRAINT "user_role_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_role" ADD CONSTRAINT "user_role_grantedByUserId_user_id_fk" FOREIGN KEY ("grantedByUserId") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "audit_event" ADD CONSTRAINT "audit_event_recordId_health_record_id_fk" FOREIGN KEY ("recordId") REFERENCES "public"."health_record"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "audit_event" ADD CONSTRAINT "audit_event_actorUserId_user_id_fk" FOREIGN KEY ("actorUserId") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content_correction" ADD CONSTRAINT "content_correction_recordId_health_record_id_fk" FOREIGN KEY ("recordId") REFERENCES "public"."health_record"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content_correction" ADD CONSTRAINT "content_correction_correctedByUserId_user_id_fk" FOREIGN KEY ("correctedByUserId") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "health_record" ADD CONSTRAINT "health_record_reviewerId_user_id_fk" FOREIGN KEY ("reviewerId") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;
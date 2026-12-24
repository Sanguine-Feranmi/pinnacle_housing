import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "payload"."enum_inquiries_status" AS ENUM('new', 'contacted', 'qualified', 'closed');
  CREATE TYPE "payload"."enum_inquiries_source" AS ENUM('services-page', 'contact-page', 'other', 'manual');
  CREATE TYPE "payload"."enum_inquiries_email_status" AS ENUM('sent', 'failed', 'skipped');
  CREATE TYPE "payload"."enum_subscribers_status" AS ENUM('subscribed', 'unsubscribed');
  CREATE TYPE "payload"."enum_projects_sections_images_layout" AS ENUM('none', 'single', 'pair-wide', 'pair-equal');
  CREATE TYPE "payload"."enum_projects_type" AS ENUM('residential', 'commercial', 'mixed-use');
  CREATE TYPE "payload"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__projects_v_version_sections_images_layout" AS ENUM('none', 'single', 'pair-wide', 'pair-equal');
  CREATE TYPE "payload"."enum__projects_v_version_type" AS ENUM('residential', 'commercial', 'mixed-use');
  CREATE TYPE "payload"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_services_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum__services_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "payload"."enum_post_categories_filter_group" AS ENUM('home-design', 'sustainability', 'renovation');
  CREATE TYPE "payload"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TABLE "payload"."inquiries_history" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"event" varchar,
  	"by" varchar,
  	"at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."inquiries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"service" varchar NOT NULL,
  	"budget" varchar,
  	"location" varchar,
  	"message" varchar,
  	"internal_notes" varchar,
  	"status" "payload"."enum_inquiries_status" DEFAULT 'new' NOT NULL,
  	"assigned_to_id" integer,
  	"follow_up_at" timestamp(3) with time zone,
  	"source" "payload"."enum_inquiries_source" DEFAULT 'manual' NOT NULL,
  	"consent" boolean DEFAULT false,
  	"consent_at" timestamp(3) with time zone,
  	"email_status" "payload"."enum_inquiries_email_status",
  	"country_code" varchar,
  	"source_path" varchar,
  	"ip_hash" varchar,
  	"user_agent" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."subscribers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL,
  	"status" "payload"."enum_subscribers_status" DEFAULT 'subscribed' NOT NULL,
  	"consent_at" timestamp(3) with time zone NOT NULL,
  	"source" varchar,
  	"unsubscribe_token" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."projects_amenities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "payload"."projects_sections_images_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "payload"."projects_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" jsonb,
  	"images_layout" "payload"."enum_projects_sections_images_layout" DEFAULT 'none'
  );
  
  CREATE TABLE "payload"."projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar,
  	"short_description" varchar,
  	"intro" varchar,
  	"type" "payload"."enum_projects_type",
  	"category" varchar,
  	"location_id" integer,
  	"cost_range_id" integer,
  	"address" varchar,
  	"tag" varchar,
  	"card_image_id" integer,
  	"hero_image_id" integer,
  	"map_pin_show_on_map" boolean DEFAULT false,
  	"map_pin_lg_x" numeric,
  	"map_pin_lg_y" numeric,
  	"map_pin_md_x" numeric,
  	"map_pin_md_y" numeric,
  	"map_pin_base_x" numeric,
  	"map_pin_base_y" numeric,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_og_image_id" integer,
  	"slug" varchar,
  	"featured_on_home" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."_projects_v_version_amenities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_projects_v_version_sections_images_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_projects_v_version_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" jsonb,
  	"images_layout" "payload"."enum__projects_v_version_sections_images_layout" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_title" varchar,
  	"version_short_description" varchar,
  	"version_intro" varchar,
  	"version_type" "payload"."enum__projects_v_version_type",
  	"version_category" varchar,
  	"version_location_id" integer,
  	"version_cost_range_id" integer,
  	"version_address" varchar,
  	"version_tag" varchar,
  	"version_card_image_id" integer,
  	"version_hero_image_id" integer,
  	"version_map_pin_show_on_map" boolean DEFAULT false,
  	"version_map_pin_lg_x" numeric,
  	"version_map_pin_lg_y" numeric,
  	"version_map_pin_md_x" numeric,
  	"version_map_pin_md_y" numeric,
  	"version_map_pin_base_x" numeric,
  	"version_map_pin_base_y" numeric,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_og_image_id" integer,
  	"version_slug" varchar,
  	"version_featured_on_home" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."posts_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" jsonb
  );
  
  CREATE TABLE "payload"."posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"excerpt" varchar,
  	"intro" varchar,
  	"category_id" integer,
  	"author_id" integer,
  	"card_image_id" integer,
  	"hero_image_id" integer,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_og_image_id" integer,
  	"slug" varchar,
  	"published_at" timestamp(3) with time zone,
  	"featured" boolean DEFAULT false,
  	"reading_time" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."_posts_v_version_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_intro" varchar,
  	"version_category_id" integer,
  	"version_author_id" integer,
  	"version_card_image_id" integer,
  	"version_hero_image_id" integer,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_og_image_id" integer,
  	"version_slug" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_featured" boolean DEFAULT false,
  	"version_reading_time" numeric,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."services_sub_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"home_card_title" varchar,
  	"home_card_description" varchar,
  	"home_card_image_id" integer
  );
  
  CREATE TABLE "payload"."services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"home_tab_label" varchar,
  	"cta_label" varchar DEFAULT 'Schedule a Call',
  	"hero_title" varchar,
  	"hero_description" varchar,
  	"hero_image_id" integer,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_og_image_id" integer,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "payload"."enum_services_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "payload"."_services_v_version_sub_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"home_card_title" varchar,
  	"home_card_description" varchar,
  	"home_card_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "payload"."_services_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_title" varchar,
  	"version_intro" varchar,
  	"version_home_tab_label" varchar,
  	"version_cta_label" varchar DEFAULT 'Schedule a Call',
  	"version_hero_title" varchar,
  	"version_hero_description" varchar,
  	"version_hero_image_id" integer,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_og_image_id" integer,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "payload"."enum__services_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "payload"."testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"quote" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar,
  	"company" varchar,
  	"avatar_id" integer,
  	"show_on_home" boolean DEFAULT true,
  	"show_on_about" boolean DEFAULT true,
  	"desktop_only" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."team_members" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar NOT NULL,
  	"role" varchar NOT NULL,
  	"bio" varchar,
  	"photo_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."faqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_hero_url" varchar,
  	"sizes_hero_width" numeric,
  	"sizes_hero_height" numeric,
  	"sizes_hero_mime_type" varchar,
  	"sizes_hero_filesize" numeric,
  	"sizes_hero_filename" varchar,
  	"sizes_full_url" varchar,
  	"sizes_full_width" numeric,
  	"sizes_full_height" numeric,
  	"sizes_full_mime_type" varchar,
  	"sizes_full_filesize" numeric,
  	"sizes_full_filename" varchar
  );
  
  CREATE TABLE "payload"."locations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."cost_ranges" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"label" varchar NOT NULL,
  	"min" numeric NOT NULL,
  	"max" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."post_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"filter_group" "payload"."enum_post_categories_filter_group" NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."authors" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"avatar_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "payload"."users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" "payload"."enum_users_role" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload"."payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"inquiries_id" integer,
  	"subscribers_id" integer,
  	"projects_id" integer,
  	"posts_id" integer,
  	"services_id" integer,
  	"testimonials_id" integer,
  	"team_members_id" integer,
  	"faqs_id" integer,
  	"media_id" integer,
  	"locations_id" integer,
  	"cost_ranges_id" integer,
  	"post_categories_id" integer,
  	"authors_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload"."payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload"."payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload"."home_page_hero_floating_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar,
  	"rating" numeric DEFAULT 5,
  	"avatar_id" integer
  );
  
  CREATE TABLE "payload"."home_page_about_banner_decorative_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."home_page_rating_summary_avatars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."home_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar NOT NULL,
  	"hero_description" varchar NOT NULL,
  	"hero_primary_cta_label" varchar NOT NULL,
  	"hero_primary_cta_href" varchar NOT NULL,
  	"hero_secondary_cta_label" varchar NOT NULL,
  	"hero_secondary_cta_href" varchar NOT NULL,
  	"hero_image_id" integer NOT NULL,
  	"about_banner_title_start" varchar NOT NULL,
  	"about_banner_title_end" varchar NOT NULL,
  	"about_banner_description" varchar NOT NULL,
  	"about_banner_cta_label" varchar NOT NULL,
  	"about_banner_cta_href" varchar NOT NULL,
  	"rating_summary_score" numeric NOT NULL,
  	"rating_summary_out_of" numeric DEFAULT 5,
  	"rating_summary_label" varchar NOT NULL,
  	"featured_projects_section_title" varchar NOT NULL,
  	"featured_projects_section_description" varchar,
  	"services_section_title" varchar NOT NULL,
  	"services_section_description" varchar,
  	"testimonials_section_title" varchar NOT NULL,
  	"testimonials_section_description" varchar,
  	"latest_news_section_title" varchar NOT NULL,
  	"latest_news_section_description" varchar,
  	"faq_section_title" varchar NOT NULL,
  	"cta_banner_title_line1" varchar NOT NULL,
  	"cta_banner_title_line2" varchar,
  	"cta_banner_cta_label" varchar NOT NULL,
  	"cta_banner_cta_href" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."about_page_hero_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE "payload"."about_page_story_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."about_page_achievements_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."about_page_achievements_awards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."about_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar NOT NULL,
  	"hero_description" varchar NOT NULL,
  	"story_title" varchar DEFAULT 'Our Story
  & Values' NOT NULL,
  	"story_paragraphs" jsonb NOT NULL,
  	"story_founder_quote_text" varchar NOT NULL,
  	"story_founder_quote_name" varchar NOT NULL,
  	"story_founder_quote_role" varchar,
  	"story_founder_quote_avatar_id" integer,
  	"story_values_intro" varchar,
  	"achievements_title" varchar NOT NULL,
  	"achievements_description" varchar,
  	"team_title" varchar NOT NULL,
  	"team_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."projects_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"map_image_id" integer NOT NULL,
  	"section_title" varchar NOT NULL,
  	"section_description" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."blog_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar NOT NULL,
  	"hero_description" varchar,
  	"listing_title" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."contact_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar NOT NULL,
  	"hero_description" varchar NOT NULL,
  	"hero_image_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."legal_privacy" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Privacy Policy' NOT NULL,
  	"last_updated" timestamp(3) with time zone NOT NULL,
  	"body" jsonb NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."legal_terms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Terms & Conditions' NOT NULL,
  	"last_updated" timestamp(3) with time zone NOT NULL,
  	"body" jsonb NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."not_found_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar DEFAULT '404' NOT NULL,
  	"title" varchar NOT NULL,
  	"cta_label" varchar NOT NULL,
  	"cta_href" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload"."site_settings_inquiry_recipients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."site_settings_inquiry_form_budgets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."site_settings_inquiry_form_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "payload"."site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"contact_email" varchar NOT NULL,
  	"contact_phone" varchar NOT NULL,
  	"contact_phone_e164" varchar NOT NULL,
  	"contact_address" varchar NOT NULL,
  	"contact_maps_url" varchar,
  	"socials_facebook" varchar,
  	"socials_x" varchar,
  	"socials_linkedin" varchar,
  	"socials_instagram" varchar,
  	"socials_youtube" varchar,
  	"footer_copyright_template" varchar DEFAULT '@{year} Pinnacle. All Rights Reserved.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "payload"."inquiries_history" ADD CONSTRAINT "inquiries_history_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."inquiries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."inquiries" ADD CONSTRAINT "inquiries_assigned_to_id_users_id_fk" FOREIGN KEY ("assigned_to_id") REFERENCES "payload"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."projects_amenities" ADD CONSTRAINT "projects_amenities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."projects_sections_images_items" ADD CONSTRAINT "projects_sections_images_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."projects_sections_images_items" ADD CONSTRAINT "projects_sections_images_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."projects_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."projects_sections" ADD CONSTRAINT "projects_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."projects" ADD CONSTRAINT "projects_location_id_locations_id_fk" FOREIGN KEY ("location_id") REFERENCES "payload"."locations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."projects" ADD CONSTRAINT "projects_cost_range_id_cost_ranges_id_fk" FOREIGN KEY ("cost_range_id") REFERENCES "payload"."cost_ranges"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."projects" ADD CONSTRAINT "projects_card_image_id_media_id_fk" FOREIGN KEY ("card_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."projects" ADD CONSTRAINT "projects_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."projects" ADD CONSTRAINT "projects_seo_og_image_id_media_id_fk" FOREIGN KEY ("seo_og_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_projects_v_version_amenities" ADD CONSTRAINT "_projects_v_version_amenities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_projects_v_version_sections_images_items" ADD CONSTRAINT "_projects_v_version_sections_images_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_projects_v_version_sections_images_items" ADD CONSTRAINT "_projects_v_version_sections_images_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_projects_v_version_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_projects_v_version_sections" ADD CONSTRAINT "_projects_v_version_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_projects_v" ADD CONSTRAINT "_projects_v_version_location_id_locations_id_fk" FOREIGN KEY ("version_location_id") REFERENCES "payload"."locations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_projects_v" ADD CONSTRAINT "_projects_v_version_cost_range_id_cost_ranges_id_fk" FOREIGN KEY ("version_cost_range_id") REFERENCES "payload"."cost_ranges"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_projects_v" ADD CONSTRAINT "_projects_v_version_card_image_id_media_id_fk" FOREIGN KEY ("version_card_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_projects_v" ADD CONSTRAINT "_projects_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_projects_v" ADD CONSTRAINT "_projects_v_version_seo_og_image_id_media_id_fk" FOREIGN KEY ("version_seo_og_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."posts_sections" ADD CONSTRAINT "posts_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."posts" ADD CONSTRAINT "posts_category_id_post_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "payload"."post_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."posts" ADD CONSTRAINT "posts_author_id_authors_id_fk" FOREIGN KEY ("author_id") REFERENCES "payload"."authors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."posts" ADD CONSTRAINT "posts_card_image_id_media_id_fk" FOREIGN KEY ("card_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."posts" ADD CONSTRAINT "posts_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."posts" ADD CONSTRAINT "posts_seo_og_image_id_media_id_fk" FOREIGN KEY ("seo_og_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_posts_v_version_sections" ADD CONSTRAINT "_posts_v_version_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_posts_v" ADD CONSTRAINT "_posts_v_version_category_id_post_categories_id_fk" FOREIGN KEY ("version_category_id") REFERENCES "payload"."post_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_posts_v" ADD CONSTRAINT "_posts_v_version_author_id_authors_id_fk" FOREIGN KEY ("version_author_id") REFERENCES "payload"."authors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_posts_v" ADD CONSTRAINT "_posts_v_version_card_image_id_media_id_fk" FOREIGN KEY ("version_card_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_posts_v" ADD CONSTRAINT "_posts_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_posts_v" ADD CONSTRAINT "_posts_v_version_seo_og_image_id_media_id_fk" FOREIGN KEY ("version_seo_og_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."services_sub_services" ADD CONSTRAINT "services_sub_services_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."services_sub_services" ADD CONSTRAINT "services_sub_services_home_card_image_id_media_id_fk" FOREIGN KEY ("home_card_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."services_sub_services" ADD CONSTRAINT "services_sub_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."services" ADD CONSTRAINT "services_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."services" ADD CONSTRAINT "services_seo_og_image_id_media_id_fk" FOREIGN KEY ("seo_og_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_services_v_version_sub_services" ADD CONSTRAINT "_services_v_version_sub_services_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_services_v_version_sub_services" ADD CONSTRAINT "_services_v_version_sub_services_home_card_image_id_media_id_fk" FOREIGN KEY ("home_card_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_services_v_version_sub_services" ADD CONSTRAINT "_services_v_version_sub_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."_services_v" ADD CONSTRAINT "_services_v_parent_id_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_services_v" ADD CONSTRAINT "_services_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."_services_v" ADD CONSTRAINT "_services_v_version_seo_og_image_id_media_id_fk" FOREIGN KEY ("version_seo_og_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."testimonials" ADD CONSTRAINT "testimonials_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."team_members" ADD CONSTRAINT "team_members_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."authors" ADD CONSTRAINT "authors_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_inquiries_fk" FOREIGN KEY ("inquiries_id") REFERENCES "payload"."inquiries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_subscribers_fk" FOREIGN KEY ("subscribers_id") REFERENCES "payload"."subscribers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "payload"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "payload"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "payload"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "payload"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_team_members_fk" FOREIGN KEY ("team_members_id") REFERENCES "payload"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "payload"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "payload"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "payload"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_cost_ranges_fk" FOREIGN KEY ("cost_ranges_id") REFERENCES "payload"."cost_ranges"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_post_categories_fk" FOREIGN KEY ("post_categories_id") REFERENCES "payload"."post_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_authors_fk" FOREIGN KEY ("authors_id") REFERENCES "payload"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "payload"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "payload"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "payload"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."home_page_hero_floating_reviews" ADD CONSTRAINT "home_page_hero_floating_reviews_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."home_page_hero_floating_reviews" ADD CONSTRAINT "home_page_hero_floating_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."home_page_about_banner_decorative_images" ADD CONSTRAINT "home_page_about_banner_decorative_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."home_page_about_banner_decorative_images" ADD CONSTRAINT "home_page_about_banner_decorative_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."home_page_rating_summary_avatars" ADD CONSTRAINT "home_page_rating_summary_avatars_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."home_page_rating_summary_avatars" ADD CONSTRAINT "home_page_rating_summary_avatars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."home_page" ADD CONSTRAINT "home_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."about_page_hero_images" ADD CONSTRAINT "about_page_hero_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."about_page_hero_images" ADD CONSTRAINT "about_page_hero_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_page_story_values" ADD CONSTRAINT "about_page_story_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_page_achievements_stats" ADD CONSTRAINT "about_page_achievements_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_page_achievements_awards" ADD CONSTRAINT "about_page_achievements_awards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."about_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."about_page" ADD CONSTRAINT "about_page_story_founder_quote_avatar_id_media_id_fk" FOREIGN KEY ("story_founder_quote_avatar_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."projects_page" ADD CONSTRAINT "projects_page_map_image_id_media_id_fk" FOREIGN KEY ("map_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."contact_page" ADD CONSTRAINT "contact_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "payload"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload"."site_settings_inquiry_recipients" ADD CONSTRAINT "site_settings_inquiry_recipients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_settings_inquiry_form_budgets" ADD CONSTRAINT "site_settings_inquiry_form_budgets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload"."site_settings_inquiry_form_locations" ADD CONSTRAINT "site_settings_inquiry_form_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "payload"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "inquiries_history_order_idx" ON "payload"."inquiries_history" USING btree ("_order");
  CREATE INDEX "inquiries_history_parent_id_idx" ON "payload"."inquiries_history" USING btree ("_parent_id");
  CREATE INDEX "inquiries_status_idx" ON "payload"."inquiries" USING btree ("status");
  CREATE INDEX "inquiries_assigned_to_idx" ON "payload"."inquiries" USING btree ("assigned_to_id");
  CREATE INDEX "inquiries_updated_at_idx" ON "payload"."inquiries" USING btree ("updated_at");
  CREATE INDEX "inquiries_created_at_idx" ON "payload"."inquiries" USING btree ("created_at");
  CREATE UNIQUE INDEX "subscribers_email_idx" ON "payload"."subscribers" USING btree ("email");
  CREATE UNIQUE INDEX "subscribers_unsubscribe_token_idx" ON "payload"."subscribers" USING btree ("unsubscribe_token");
  CREATE INDEX "subscribers_updated_at_idx" ON "payload"."subscribers" USING btree ("updated_at");
  CREATE INDEX "subscribers_created_at_idx" ON "payload"."subscribers" USING btree ("created_at");
  CREATE INDEX "projects_amenities_order_idx" ON "payload"."projects_amenities" USING btree ("_order");
  CREATE INDEX "projects_amenities_parent_id_idx" ON "payload"."projects_amenities" USING btree ("_parent_id");
  CREATE INDEX "projects_sections_images_items_order_idx" ON "payload"."projects_sections_images_items" USING btree ("_order");
  CREATE INDEX "projects_sections_images_items_parent_id_idx" ON "payload"."projects_sections_images_items" USING btree ("_parent_id");
  CREATE INDEX "projects_sections_images_items_image_idx" ON "payload"."projects_sections_images_items" USING btree ("image_id");
  CREATE INDEX "projects_sections_order_idx" ON "payload"."projects_sections" USING btree ("_order");
  CREATE INDEX "projects_sections_parent_id_idx" ON "payload"."projects_sections" USING btree ("_parent_id");
  CREATE INDEX "projects__order_idx" ON "payload"."projects" USING btree ("_order");
  CREATE INDEX "projects_location_idx" ON "payload"."projects" USING btree ("location_id");
  CREATE INDEX "projects_cost_range_idx" ON "payload"."projects" USING btree ("cost_range_id");
  CREATE INDEX "projects_card_image_idx" ON "payload"."projects" USING btree ("card_image_id");
  CREATE INDEX "projects_hero_image_idx" ON "payload"."projects" USING btree ("hero_image_id");
  CREATE INDEX "projects_seo_seo_og_image_idx" ON "payload"."projects" USING btree ("seo_og_image_id");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "payload"."projects" USING btree ("slug");
  CREATE INDEX "projects_updated_at_idx" ON "payload"."projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "payload"."projects" USING btree ("created_at");
  CREATE INDEX "projects__status_idx" ON "payload"."projects" USING btree ("_status");
  CREATE INDEX "_projects_v_version_amenities_order_idx" ON "payload"."_projects_v_version_amenities" USING btree ("_order");
  CREATE INDEX "_projects_v_version_amenities_parent_id_idx" ON "payload"."_projects_v_version_amenities" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_sections_images_items_order_idx" ON "payload"."_projects_v_version_sections_images_items" USING btree ("_order");
  CREATE INDEX "_projects_v_version_sections_images_items_parent_id_idx" ON "payload"."_projects_v_version_sections_images_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_sections_images_items_image_idx" ON "payload"."_projects_v_version_sections_images_items" USING btree ("image_id");
  CREATE INDEX "_projects_v_version_sections_order_idx" ON "payload"."_projects_v_version_sections" USING btree ("_order");
  CREATE INDEX "_projects_v_version_sections_parent_id_idx" ON "payload"."_projects_v_version_sections" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_parent_idx" ON "payload"."_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version__order_idx" ON "payload"."_projects_v" USING btree ("version__order");
  CREATE INDEX "_projects_v_version_version_location_idx" ON "payload"."_projects_v" USING btree ("version_location_id");
  CREATE INDEX "_projects_v_version_version_cost_range_idx" ON "payload"."_projects_v" USING btree ("version_cost_range_id");
  CREATE INDEX "_projects_v_version_version_card_image_idx" ON "payload"."_projects_v" USING btree ("version_card_image_id");
  CREATE INDEX "_projects_v_version_version_hero_image_idx" ON "payload"."_projects_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_projects_v_version_seo_version_seo_og_image_idx" ON "payload"."_projects_v" USING btree ("version_seo_og_image_id");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "payload"."_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "payload"."_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "payload"."_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "payload"."_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "payload"."_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "payload"."_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_latest_idx" ON "payload"."_projects_v" USING btree ("latest");
  CREATE INDEX "posts_sections_order_idx" ON "payload"."posts_sections" USING btree ("_order");
  CREATE INDEX "posts_sections_parent_id_idx" ON "payload"."posts_sections" USING btree ("_parent_id");
  CREATE INDEX "posts_category_idx" ON "payload"."posts" USING btree ("category_id");
  CREATE INDEX "posts_author_idx" ON "payload"."posts" USING btree ("author_id");
  CREATE INDEX "posts_card_image_idx" ON "payload"."posts" USING btree ("card_image_id");
  CREATE INDEX "posts_hero_image_idx" ON "payload"."posts" USING btree ("hero_image_id");
  CREATE INDEX "posts_seo_seo_og_image_idx" ON "payload"."posts" USING btree ("seo_og_image_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "payload"."posts" USING btree ("slug");
  CREATE INDEX "posts_updated_at_idx" ON "payload"."posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "payload"."posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "payload"."posts" USING btree ("_status");
  CREATE INDEX "_posts_v_version_sections_order_idx" ON "payload"."_posts_v_version_sections" USING btree ("_order");
  CREATE INDEX "_posts_v_version_sections_parent_id_idx" ON "payload"."_posts_v_version_sections" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_parent_idx" ON "payload"."_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_category_idx" ON "payload"."_posts_v" USING btree ("version_category_id");
  CREATE INDEX "_posts_v_version_version_author_idx" ON "payload"."_posts_v" USING btree ("version_author_id");
  CREATE INDEX "_posts_v_version_version_card_image_idx" ON "payload"."_posts_v" USING btree ("version_card_image_id");
  CREATE INDEX "_posts_v_version_version_hero_image_idx" ON "payload"."_posts_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_posts_v_version_seo_version_seo_og_image_idx" ON "payload"."_posts_v" USING btree ("version_seo_og_image_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "payload"."_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "payload"."_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "payload"."_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "payload"."_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "payload"."_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "payload"."_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_latest_idx" ON "payload"."_posts_v" USING btree ("latest");
  CREATE INDEX "services_sub_services_order_idx" ON "payload"."services_sub_services" USING btree ("_order");
  CREATE INDEX "services_sub_services_parent_id_idx" ON "payload"."services_sub_services" USING btree ("_parent_id");
  CREATE INDEX "services_sub_services_image_idx" ON "payload"."services_sub_services" USING btree ("image_id");
  CREATE INDEX "services_sub_services_home_card_image_idx" ON "payload"."services_sub_services" USING btree ("home_card_image_id");
  CREATE INDEX "services__order_idx" ON "payload"."services" USING btree ("_order");
  CREATE INDEX "services_hero_hero_image_idx" ON "payload"."services" USING btree ("hero_image_id");
  CREATE INDEX "services_seo_seo_og_image_idx" ON "payload"."services" USING btree ("seo_og_image_id");
  CREATE UNIQUE INDEX "services_slug_idx" ON "payload"."services" USING btree ("slug");
  CREATE INDEX "services_updated_at_idx" ON "payload"."services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "payload"."services" USING btree ("created_at");
  CREATE INDEX "services__status_idx" ON "payload"."services" USING btree ("_status");
  CREATE INDEX "_services_v_version_sub_services_order_idx" ON "payload"."_services_v_version_sub_services" USING btree ("_order");
  CREATE INDEX "_services_v_version_sub_services_parent_id_idx" ON "payload"."_services_v_version_sub_services" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_sub_services_image_idx" ON "payload"."_services_v_version_sub_services" USING btree ("image_id");
  CREATE INDEX "_services_v_version_sub_services_home_card_image_idx" ON "payload"."_services_v_version_sub_services" USING btree ("home_card_image_id");
  CREATE INDEX "_services_v_parent_idx" ON "payload"."_services_v" USING btree ("parent_id");
  CREATE INDEX "_services_v_version_version__order_idx" ON "payload"."_services_v" USING btree ("version__order");
  CREATE INDEX "_services_v_version_hero_version_hero_image_idx" ON "payload"."_services_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_services_v_version_seo_version_seo_og_image_idx" ON "payload"."_services_v" USING btree ("version_seo_og_image_id");
  CREATE INDEX "_services_v_version_version_slug_idx" ON "payload"."_services_v" USING btree ("version_slug");
  CREATE INDEX "_services_v_version_version_updated_at_idx" ON "payload"."_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_services_v_version_version_created_at_idx" ON "payload"."_services_v" USING btree ("version_created_at");
  CREATE INDEX "_services_v_version_version__status_idx" ON "payload"."_services_v" USING btree ("version__status");
  CREATE INDEX "_services_v_created_at_idx" ON "payload"."_services_v" USING btree ("created_at");
  CREATE INDEX "_services_v_updated_at_idx" ON "payload"."_services_v" USING btree ("updated_at");
  CREATE INDEX "_services_v_latest_idx" ON "payload"."_services_v" USING btree ("latest");
  CREATE INDEX "testimonials__order_idx" ON "payload"."testimonials" USING btree ("_order");
  CREATE INDEX "testimonials_avatar_idx" ON "payload"."testimonials" USING btree ("avatar_id");
  CREATE INDEX "testimonials_updated_at_idx" ON "payload"."testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "payload"."testimonials" USING btree ("created_at");
  CREATE INDEX "team_members__order_idx" ON "payload"."team_members" USING btree ("_order");
  CREATE INDEX "team_members_photo_idx" ON "payload"."team_members" USING btree ("photo_id");
  CREATE INDEX "team_members_updated_at_idx" ON "payload"."team_members" USING btree ("updated_at");
  CREATE INDEX "team_members_created_at_idx" ON "payload"."team_members" USING btree ("created_at");
  CREATE INDEX "faqs__order_idx" ON "payload"."faqs" USING btree ("_order");
  CREATE INDEX "faqs_updated_at_idx" ON "payload"."faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "payload"."faqs" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "payload"."media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "payload"."media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "payload"."media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "payload"."media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "payload"."media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "payload"."media" USING btree ("sizes_hero_filename");
  CREATE INDEX "media_sizes_full_sizes_full_filename_idx" ON "payload"."media" USING btree ("sizes_full_filename");
  CREATE INDEX "locations__order_idx" ON "payload"."locations" USING btree ("_order");
  CREATE UNIQUE INDEX "locations_slug_idx" ON "payload"."locations" USING btree ("slug");
  CREATE INDEX "locations_updated_at_idx" ON "payload"."locations" USING btree ("updated_at");
  CREATE INDEX "locations_created_at_idx" ON "payload"."locations" USING btree ("created_at");
  CREATE INDEX "cost_ranges__order_idx" ON "payload"."cost_ranges" USING btree ("_order");
  CREATE INDEX "cost_ranges_updated_at_idx" ON "payload"."cost_ranges" USING btree ("updated_at");
  CREATE INDEX "cost_ranges_created_at_idx" ON "payload"."cost_ranges" USING btree ("created_at");
  CREATE UNIQUE INDEX "post_categories_slug_idx" ON "payload"."post_categories" USING btree ("slug");
  CREATE INDEX "post_categories_updated_at_idx" ON "payload"."post_categories" USING btree ("updated_at");
  CREATE INDEX "post_categories_created_at_idx" ON "payload"."post_categories" USING btree ("created_at");
  CREATE INDEX "authors_avatar_idx" ON "payload"."authors" USING btree ("avatar_id");
  CREATE INDEX "authors_updated_at_idx" ON "payload"."authors" USING btree ("updated_at");
  CREATE INDEX "authors_created_at_idx" ON "payload"."authors" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "payload"."users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "payload"."users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "payload"."users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "payload"."users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "payload"."users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload"."payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload"."payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload"."payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload"."payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload"."payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload"."payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload"."payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_inquiries_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("inquiries_id");
  CREATE INDEX "payload_locked_documents_rels_subscribers_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("subscribers_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_team_members_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("team_members_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_locations_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("locations_id");
  CREATE INDEX "payload_locked_documents_rels_cost_ranges_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("cost_ranges_id");
  CREATE INDEX "payload_locked_documents_rels_post_categories_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("post_categories_id");
  CREATE INDEX "payload_locked_documents_rels_authors_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("authors_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload"."payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload"."payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload"."payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload"."payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload"."payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload"."payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload"."payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload"."payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload"."payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload"."payload_migrations" USING btree ("created_at");
  CREATE INDEX "home_page_hero_floating_reviews_order_idx" ON "payload"."home_page_hero_floating_reviews" USING btree ("_order");
  CREATE INDEX "home_page_hero_floating_reviews_parent_id_idx" ON "payload"."home_page_hero_floating_reviews" USING btree ("_parent_id");
  CREATE INDEX "home_page_hero_floating_reviews_avatar_idx" ON "payload"."home_page_hero_floating_reviews" USING btree ("avatar_id");
  CREATE INDEX "home_page_about_banner_decorative_images_order_idx" ON "payload"."home_page_about_banner_decorative_images" USING btree ("_order");
  CREATE INDEX "home_page_about_banner_decorative_images_parent_id_idx" ON "payload"."home_page_about_banner_decorative_images" USING btree ("_parent_id");
  CREATE INDEX "home_page_about_banner_decorative_images_image_idx" ON "payload"."home_page_about_banner_decorative_images" USING btree ("image_id");
  CREATE INDEX "home_page_rating_summary_avatars_order_idx" ON "payload"."home_page_rating_summary_avatars" USING btree ("_order");
  CREATE INDEX "home_page_rating_summary_avatars_parent_id_idx" ON "payload"."home_page_rating_summary_avatars" USING btree ("_parent_id");
  CREATE INDEX "home_page_rating_summary_avatars_image_idx" ON "payload"."home_page_rating_summary_avatars" USING btree ("image_id");
  CREATE INDEX "home_page_hero_hero_image_idx" ON "payload"."home_page" USING btree ("hero_image_id");
  CREATE INDEX "about_page_hero_images_order_idx" ON "payload"."about_page_hero_images" USING btree ("_order");
  CREATE INDEX "about_page_hero_images_parent_id_idx" ON "payload"."about_page_hero_images" USING btree ("_parent_id");
  CREATE INDEX "about_page_hero_images_image_idx" ON "payload"."about_page_hero_images" USING btree ("image_id");
  CREATE INDEX "about_page_story_values_order_idx" ON "payload"."about_page_story_values" USING btree ("_order");
  CREATE INDEX "about_page_story_values_parent_id_idx" ON "payload"."about_page_story_values" USING btree ("_parent_id");
  CREATE INDEX "about_page_achievements_stats_order_idx" ON "payload"."about_page_achievements_stats" USING btree ("_order");
  CREATE INDEX "about_page_achievements_stats_parent_id_idx" ON "payload"."about_page_achievements_stats" USING btree ("_parent_id");
  CREATE INDEX "about_page_achievements_awards_order_idx" ON "payload"."about_page_achievements_awards" USING btree ("_order");
  CREATE INDEX "about_page_achievements_awards_parent_id_idx" ON "payload"."about_page_achievements_awards" USING btree ("_parent_id");
  CREATE INDEX "about_page_story_founder_quote_story_founder_quote_avata_idx" ON "payload"."about_page" USING btree ("story_founder_quote_avatar_id");
  CREATE INDEX "projects_page_map_image_idx" ON "payload"."projects_page" USING btree ("map_image_id");
  CREATE INDEX "contact_page_hero_hero_image_idx" ON "payload"."contact_page" USING btree ("hero_image_id");
  CREATE INDEX "site_settings_inquiry_recipients_order_idx" ON "payload"."site_settings_inquiry_recipients" USING btree ("_order");
  CREATE INDEX "site_settings_inquiry_recipients_parent_id_idx" ON "payload"."site_settings_inquiry_recipients" USING btree ("_parent_id");
  CREATE INDEX "site_settings_inquiry_form_budgets_order_idx" ON "payload"."site_settings_inquiry_form_budgets" USING btree ("_order");
  CREATE INDEX "site_settings_inquiry_form_budgets_parent_id_idx" ON "payload"."site_settings_inquiry_form_budgets" USING btree ("_parent_id");
  CREATE INDEX "site_settings_inquiry_form_locations_order_idx" ON "payload"."site_settings_inquiry_form_locations" USING btree ("_order");
  CREATE INDEX "site_settings_inquiry_form_locations_parent_id_idx" ON "payload"."site_settings_inquiry_form_locations" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "payload"."inquiries_history" CASCADE;
  DROP TABLE "payload"."inquiries" CASCADE;
  DROP TABLE "payload"."subscribers" CASCADE;
  DROP TABLE "payload"."projects_amenities" CASCADE;
  DROP TABLE "payload"."projects_sections_images_items" CASCADE;
  DROP TABLE "payload"."projects_sections" CASCADE;
  DROP TABLE "payload"."projects" CASCADE;
  DROP TABLE "payload"."_projects_v_version_amenities" CASCADE;
  DROP TABLE "payload"."_projects_v_version_sections_images_items" CASCADE;
  DROP TABLE "payload"."_projects_v_version_sections" CASCADE;
  DROP TABLE "payload"."_projects_v" CASCADE;
  DROP TABLE "payload"."posts_sections" CASCADE;
  DROP TABLE "payload"."posts" CASCADE;
  DROP TABLE "payload"."_posts_v_version_sections" CASCADE;
  DROP TABLE "payload"."_posts_v" CASCADE;
  DROP TABLE "payload"."services_sub_services" CASCADE;
  DROP TABLE "payload"."services" CASCADE;
  DROP TABLE "payload"."_services_v_version_sub_services" CASCADE;
  DROP TABLE "payload"."_services_v" CASCADE;
  DROP TABLE "payload"."testimonials" CASCADE;
  DROP TABLE "payload"."team_members" CASCADE;
  DROP TABLE "payload"."faqs" CASCADE;
  DROP TABLE "payload"."media" CASCADE;
  DROP TABLE "payload"."locations" CASCADE;
  DROP TABLE "payload"."cost_ranges" CASCADE;
  DROP TABLE "payload"."post_categories" CASCADE;
  DROP TABLE "payload"."authors" CASCADE;
  DROP TABLE "payload"."users_sessions" CASCADE;
  DROP TABLE "payload"."users" CASCADE;
  DROP TABLE "payload"."payload_kv" CASCADE;
  DROP TABLE "payload"."payload_locked_documents" CASCADE;
  DROP TABLE "payload"."payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload"."payload_preferences" CASCADE;
  DROP TABLE "payload"."payload_preferences_rels" CASCADE;
  DROP TABLE "payload"."payload_migrations" CASCADE;
  DROP TABLE "payload"."home_page_hero_floating_reviews" CASCADE;
  DROP TABLE "payload"."home_page_about_banner_decorative_images" CASCADE;
  DROP TABLE "payload"."home_page_rating_summary_avatars" CASCADE;
  DROP TABLE "payload"."home_page" CASCADE;
  DROP TABLE "payload"."about_page_hero_images" CASCADE;
  DROP TABLE "payload"."about_page_story_values" CASCADE;
  DROP TABLE "payload"."about_page_achievements_stats" CASCADE;
  DROP TABLE "payload"."about_page_achievements_awards" CASCADE;
  DROP TABLE "payload"."about_page" CASCADE;
  DROP TABLE "payload"."projects_page" CASCADE;
  DROP TABLE "payload"."blog_page" CASCADE;
  DROP TABLE "payload"."contact_page" CASCADE;
  DROP TABLE "payload"."legal_privacy" CASCADE;
  DROP TABLE "payload"."legal_terms" CASCADE;
  DROP TABLE "payload"."not_found_page" CASCADE;
  DROP TABLE "payload"."site_settings_inquiry_recipients" CASCADE;
  DROP TABLE "payload"."site_settings_inquiry_form_budgets" CASCADE;
  DROP TABLE "payload"."site_settings_inquiry_form_locations" CASCADE;
  DROP TABLE "payload"."site_settings" CASCADE;
  DROP TYPE "payload"."enum_inquiries_status";
  DROP TYPE "payload"."enum_inquiries_source";
  DROP TYPE "payload"."enum_inquiries_email_status";
  DROP TYPE "payload"."enum_subscribers_status";
  DROP TYPE "payload"."enum_projects_sections_images_layout";
  DROP TYPE "payload"."enum_projects_type";
  DROP TYPE "payload"."enum_projects_status";
  DROP TYPE "payload"."enum__projects_v_version_sections_images_layout";
  DROP TYPE "payload"."enum__projects_v_version_type";
  DROP TYPE "payload"."enum__projects_v_version_status";
  DROP TYPE "payload"."enum_posts_status";
  DROP TYPE "payload"."enum__posts_v_version_status";
  DROP TYPE "payload"."enum_services_status";
  DROP TYPE "payload"."enum__services_v_version_status";
  DROP TYPE "payload"."enum_post_categories_filter_group";
  DROP TYPE "payload"."enum_users_role";`)
}

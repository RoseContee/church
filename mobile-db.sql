/*
 Navicat Premium Data Transfer

 Source Server         : church
 Source Server Type    : SQLite
 Source Server Version : 3021000
 Source Schema         : main

 Target Server Type    : SQLite
 Target Server Version : 3021000
 File Encoding         : 65001

 Date: 15/01/2023 03:17:18
*/

PRAGMA foreign_keys = false;

-- ----------------------------
-- Table structure for books
-- ----------------------------
DROP TABLE IF EXISTS "books";
CREATE TABLE "books" (
  "id" integer NOT NULL PRIMARY KEY AUTOINCREMENT,
  "title" text(255) NOT NULL,
  "link" text(255) NOT NULL,
  "download" text(255) NOT NULL,
  "favorite" integer(1) NOT NULL DEFAULT 0
);

-- ----------------------------
-- Table structure for colorings
-- ----------------------------
DROP TABLE IF EXISTS "colorings";
CREATE TABLE "colorings" (
  "id" integer NOT NULL PRIMARY KEY AUTOINCREMENT,
  "book_id" integer(11) NOT NULL,
  "chapter" text(255),
  "section" text(255),
  "lesson" text(255) NOT NULL,
  "page" integer(11) NOT NULL,
  "real_page" text(5),
  "favorite" integer(1) NOT NULL DEFAULT 0
);

-- ----------------------------
-- Table structure for curriculums
-- ----------------------------
DROP TABLE IF EXISTS "curriculums";
CREATE TABLE "curriculums" (
  "id" integer NOT NULL PRIMARY KEY AUTOINCREMENT,
  "book_id" integer(10) NOT NULL,
  "chapter" text(255),
  "section" text(255),
  "page" integer(10) NOT NULL,
  "real_page" text(5),
  "paragraph" text NOT NULL,
  "favorite" integer(1) NOT NULL DEFAULT 0
);

-- ----------------------------
-- Table structure for sermonettes
-- ----------------------------
DROP TABLE IF EXISTS "sermonettes";
CREATE TABLE "sermonettes" (
  "id" integer NOT NULL PRIMARY KEY AUTOINCREMENT,
  "title" text(255) NOT NULL,
  "link" text(255) NOT NULL,
  "download" text(255)
);

-- ----------------------------
-- Table structure for settings
-- ----------------------------
DROP TABLE IF EXISTS "settings";
CREATE TABLE "settings" (
  "id" integer NOT NULL PRIMARY KEY AUTOINCREMENT,
  "key" text(255) NOT NULL,
  "value" text(255)
);

-- ----------------------------
-- Records of settings
-- ----------------------------
INSERT INTO "settings" VALUES (1, 'books_update', NULL);
INSERT INTO "settings" VALUES (2, 'years_update', NULL);
INSERT INTO "settings" VALUES (3, 'coloring_update', NULL);
INSERT INTO "settings" VALUES (4, 'songs_update', NULL);
INSERT INTO "settings" VALUES (5, 'videos_update', NULL);
INSERT INTO "settings" VALUES (6, 'sermonettes_update', NULL);

-- ----------------------------
-- Table structure for songs
-- ----------------------------
DROP TABLE IF EXISTS "songs";
CREATE TABLE "songs" (
  "id" integer NOT NULL,
  "book_id" integer(10) NOT NULL,
  "chapter" text(255),
  "section" text(255),
  "lesson" text(255) NOT NULL,
  "title" text(255) NOT NULL,
  "link" text(255) NOT NULL,
  "favorite" integer(1) NOT NULL DEFAULT 0,
  "download" text(255),
  PRIMARY KEY ("id")
);

-- ----------------------------
-- Table structure for sqlite_sequence
-- ----------------------------
DROP TABLE IF EXISTS "sqlite_sequence";
CREATE TABLE "sqlite_sequence" (
  "name",
  "seq"
);

-- ----------------------------
-- Records of sqlite_sequence
-- ----------------------------
INSERT INTO "sqlite_sequence" VALUES ('colorings', 0);
INSERT INTO "sqlite_sequence" VALUES ('curriculums', 0);
INSERT INTO "sqlite_sequence" VALUES ('sermonettes', 0);
INSERT INTO "sqlite_sequence" VALUES ('books', 0);
INSERT INTO "sqlite_sequence" VALUES ('songs', 0);
INSERT INTO "sqlite_sequence" VALUES ('videos', 0);
INSERT INTO "sqlite_sequence" VALUES ('years', 0);
INSERT INTO "sqlite_sequence" VALUES ('settings', 6);

-- ----------------------------
-- Table structure for videos
-- ----------------------------
DROP TABLE IF EXISTS "videos";
CREATE TABLE "videos" (
  "id" integer NOT NULL,
  "book_id" integer(10) NOT NULL,
  "chapter" text(255),
  "section" text(255),
  "lesson" text(255) NOT NULL,
  "title" text(255) NOT NULL,
  "link" text(255) NOT NULL,
  "favorite" integer(1) NOT NULL DEFAULT 0,
  "download" text(255),
  PRIMARY KEY ("id")
);

-- ----------------------------
-- Table structure for years
-- ----------------------------
DROP TABLE IF EXISTS "years";
CREATE TABLE "years" (
  "id" integer NOT NULL PRIMARY KEY AUTOINCREMENT,
  "book_id" integer NOT NULL,
  "years" text NOT NULL,
  "page" integer NOT NULL
);

-- ----------------------------
-- Auto increment value for books
-- ----------------------------

-- ----------------------------
-- Auto increment value for colorings
-- ----------------------------

-- ----------------------------
-- Auto increment value for curriculums
-- ----------------------------

-- ----------------------------
-- Auto increment value for sermonettes
-- ----------------------------

-- ----------------------------
-- Auto increment value for settings
-- ----------------------------
UPDATE "sqlite_sequence" SET seq = 6 WHERE name = 'settings';

-- ----------------------------
-- Auto increment value for songs
-- ----------------------------

-- ----------------------------
-- Auto increment value for videos
-- ----------------------------

-- ----------------------------
-- Auto increment value for years
-- ----------------------------

PRAGMA foreign_keys = true;
